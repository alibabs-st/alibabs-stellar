/**
 * Freelancer Controller
 * Handles self-registration, skills, service packages, contracts, milestones, and earnings.
 */
import type { Request, Response } from 'express'
import { db } from '../db.js'
import { catchAsync } from '../utils/catchAsync.js'
import { handleError } from '../utils/handleError.js'

// ── Freelancer self-registration ──────────────────────────────────────────────

export const registerFreelancer = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.id

  // One active profile per user
  const existing = await db.worker.findFirst({ where: { ownerId: userId, deletedAt: null } })
  if (existing) {
    return res.status(409).json({ status: 'error', message: 'You already have an active freelancer profile', code: 409 })
  }

  const { name, bio, categoryId, timezone, spokenLanguages, hourlyRate, skills } = req.body

  const worker = await db.worker.create({
    data: {
      name,
      bio,
      categoryId,
      ownerId: userId,
      workMode: 'remote',
      isVerified: false,
      timezone,
      spokenLanguages: spokenLanguages ?? [],
      hourlyRate: hourlyRate ? Number(hourlyRate) : undefined,
    },
    include: { category: true },
  })

  // Attach skills
  if (skills?.length) {
    await upsertWorkerSkills(worker.id, skills)
  }

  return res.status(201).json({ data: worker, status: 'success', code: 201 })
})

// ── Skills ────────────────────────────────────────────────────────────────────

async function upsertWorkerSkills(workerId: string, skillNames: string[]) {
  const capped = skillNames.slice(0, 20)
  for (const name of capped) {
    const skill = await db.skill.upsert({
      where: { name: name.toLowerCase().trim() },
      update: {},
      create: { name: name.toLowerCase().trim() },
    })
    await db.workerSkill.upsert({
      where: { workerId_skillId: { workerId, skillId: skill.id } },
      update: {},
      create: { workerId, skillId: skill.id },
    })
  }
}

export const updateSkills = catchAsync(async (req: Request, res: Response) => {
  const { workerId } = req.params
  const { skills } = req.body

  // Ownership check
  const worker = await db.worker.findUnique({ where: { id: workerId } })
  if (!worker) return res.status(404).json({ status: 'error', message: 'Worker not found', code: 404 })
  if (worker.ownerId !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ status: 'error', message: 'Forbidden', code: 403 })
  }

  // Replace all skills
  await db.workerSkill.deleteMany({ where: { workerId } })
  await upsertWorkerSkills(workerId, skills ?? [])

  const updated = await db.workerSkill.findMany({ where: { workerId }, include: { skill: true } })
  return res.json({ data: updated.map(ws => ws.skill), status: 'success', code: 200 })
})

export const listSkills = catchAsync(async (req: Request, res: Response) => {
  const { q } = req.query
  const skills = await db.skill.findMany({
    where: q ? { name: { contains: String(q).toLowerCase(), mode: 'insensitive' } } : undefined,
    orderBy: { name: 'asc' },
    take: 50,
  })
  return res.json({ data: skills, status: 'success', code: 200 })
})

// ── Service Packages ──────────────────────────────────────────────────────────

export const listServicePackages = catchAsync(async (req: Request, res: Response) => {
  const packages = await db.servicePackage.findMany({
    where: { workerId: req.params.workerId, isActive: true },
    orderBy: { createdAt: 'asc' },
  })
  return res.json({ data: packages, status: 'success', code: 200 })
})

export const createServicePackage = catchAsync(async (req: Request, res: Response) => {
  const { workerId } = req.params
  const worker = await db.worker.findUnique({ where: { id: workerId } })
  if (!worker) return res.status(404).json({ status: 'error', message: 'Worker not found', code: 404 })
  if (worker.ownerId !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ status: 'error', message: 'Forbidden', code: 403 })
  }

  const count = await db.servicePackage.count({ where: { workerId, isActive: true } })
  if (count >= 3) {
    return res.status(422).json({ status: 'error', message: 'Maximum of 3 service packages allowed', code: 422 })
  }

  const { title, description, priceXlm, deliveryDays, deliverables } = req.body
  const pkg = await db.servicePackage.create({
    data: { workerId, title, description, priceXlm: Number(priceXlm), deliveryDays: Number(deliveryDays), deliverables: deliverables ?? [] },
  })
  return res.status(201).json({ data: pkg, status: 'success', code: 201 })
})

export const updateServicePackage = catchAsync(async (req: Request, res: Response) => {
  const pkg = await db.servicePackage.findUnique({ where: { id: req.params.packageId }, include: { worker: true } })
  if (!pkg) return res.status(404).json({ status: 'error', message: 'Package not found', code: 404 })
  if (pkg.worker.ownerId !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ status: 'error', message: 'Forbidden', code: 403 })
  }
  const updated = await db.servicePackage.update({ where: { id: req.params.packageId }, data: req.body })
  return res.json({ data: updated, status: 'success', code: 200 })
})

export const deleteServicePackage = catchAsync(async (req: Request, res: Response) => {
  const pkg = await db.servicePackage.findUnique({ where: { id: req.params.packageId }, include: { worker: true } })
  if (!pkg) return res.status(404).json({ status: 'error', message: 'Package not found', code: 404 })
  if (pkg.worker.ownerId !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ status: 'error', message: 'Forbidden', code: 403 })
  }
  await db.servicePackage.update({ where: { id: req.params.packageId }, data: { isActive: false } })
  return res.status(204).send()
})

// ── Purchase a service package → create Contract ──────────────────────────────

export const purchaseServicePackage = catchAsync(async (req: Request, res: Response) => {
  const pkg = await db.servicePackage.findUnique({ where: { id: req.params.packageId }, include: { worker: true } })
  if (!pkg || !pkg.isActive) return res.status(404).json({ status: 'error', message: 'Package not found or inactive', code: 404 })

  const contract = await db.contract.create({
    data: {
      clientId: req.user!.id,
      workerId: pkg.workerId,
      servicePackageId: pkg.id,
      title: pkg.title,
      totalXlm: pkg.priceXlm,
      milestones: {
        create: [{
          title: 'Delivery',
          description: pkg.description,
          amountXlm: pkg.priceXlm,
          dueDate: new Date(Date.now() + pkg.deliveryDays * 86400_000),
        }],
      },
    },
    include: { milestones: true },
  })
  return res.status(201).json({ data: contract, status: 'success', code: 201 })
})

// ── Contracts ─────────────────────────────────────────────────────────────────

export const listContracts = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.id
  const { role } = req.query

  const where = role === 'client'
    ? { clientId: userId }
    : role === 'worker'
    ? { worker: { ownerId: userId } }
    : { OR: [{ clientId: userId }, { worker: { ownerId: userId } }] }

  const contracts = await db.contract.findMany({
    where,
    include: { milestones: true, worker: { select: { id: true, name: true, avatar: true } }, job: { select: { id: true, title: true } } },
    orderBy: { createdAt: 'desc' },
  })
  return res.json({ data: contracts, status: 'success', code: 200 })
})

export const showContract = catchAsync(async (req: Request, res: Response) => {
  const contract = await db.contract.findUnique({
    where: { id: req.params.contractId },
    include: { milestones: true, worker: { select: { id: true, name: true, avatar: true } }, job: true, servicePackage: true },
  })
  if (!contract) return res.status(404).json({ status: 'error', message: 'Contract not found', code: 404 })
  if (contract.clientId !== req.user!.id && contract.worker.id !== req.user!.id && req.user!.role !== 'admin') {
    return res.status(403).json({ status: 'error', message: 'Forbidden', code: 403 })
  }
  return res.json({ data: contract, status: 'success', code: 200 })
})

// ── Milestones ────────────────────────────────────────────────────────────────

export const completeMilestone = catchAsync(async (req: Request, res: Response) => {
  const milestone = await db.milestone.findUnique({ where: { id: req.params.milestoneId }, include: { contract: { include: { worker: true } } } })
  if (!milestone) return res.status(404).json({ status: 'error', message: 'Milestone not found', code: 404 })
  if (milestone.contract.worker.ownerId !== req.user!.id) {
    return res.status(403).json({ status: 'error', message: 'Only the worker can mark milestones complete', code: 403 })
  }
  const updated = await db.milestone.update({
    where: { id: req.params.milestoneId },
    data: { status: 'pending_review', completedAt: new Date() },
  })
  return res.json({ data: updated, status: 'success', code: 200 })
})

export const approveMilestone = catchAsync(async (req: Request, res: Response) => {
  const milestone = await db.milestone.findUnique({ where: { id: req.params.milestoneId }, include: { contract: true } })
  if (!milestone) return res.status(404).json({ status: 'error', message: 'Milestone not found', code: 404 })
  if (milestone.contract.clientId !== req.user!.id) {
    return res.status(403).json({ status: 'error', message: 'Only the client can approve milestones', code: 403 })
  }
  const updated = await db.milestone.update({
    where: { id: req.params.milestoneId },
    data: { status: 'approved', approvedAt: new Date() },
  })

  // Check if all milestones are approved → complete contract
  const allApproved = await db.milestone.count({ where: { contractId: milestone.contractId, status: { not: 'approved' } } })
  if (allApproved === 0) {
    await db.contract.update({ where: { id: milestone.contractId }, data: { status: 'completed' } })
  }

  return res.json({ data: updated, status: 'success', code: 200 })
})

// ── Earnings dashboard ────────────────────────────────────────────────────────

export const getEarnings = catchAsync(async (req: Request, res: Response) => {
  const worker = await db.worker.findFirst({ where: { ownerId: req.user!.id, deletedAt: null } })
  if (!worker) return res.status(404).json({ status: 'error', message: 'No freelancer profile found', code: 404 })

  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const [allTime, thisMonth, activeContracts, pendingMilestones, payouts] = await Promise.all([
    db.milestone.aggregate({ where: { contract: { workerId: worker.id }, status: 'approved' }, _sum: { amountXlm: true } }),
    db.milestone.aggregate({ where: { contract: { workerId: worker.id }, status: 'approved', approvedAt: { gte: startOfMonth } }, _sum: { amountXlm: true } }),
    db.contract.count({ where: { workerId: worker.id, status: 'active' } }),
    db.milestone.count({ where: { contract: { workerId: worker.id }, status: { in: ['pending', 'in_progress', 'pending_review'] } } }),
    db.milestone.findMany({
      where: { contract: { workerId: worker.id }, status: 'approved' },
      include: { contract: { select: { title: true } } },
      orderBy: { approvedAt: 'desc' },
      take: 20,
    }),
  ])

  return res.json({
    data: {
      totalXlm: allTime._sum.amountXlm ?? 0,
      monthXlm: thisMonth._sum.amountXlm ?? 0,
      activeContracts,
      pendingMilestones,
      walletConnected: !!worker.walletAddress,
      payouts: payouts.map(m => ({ date: m.approvedAt, amountXlm: m.amountXlm, contractTitle: m.contract.title })),
    },
    status: 'success',
    code: 200,
  })
})
