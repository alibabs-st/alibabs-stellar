import { Router } from 'express'
import { authenticate } from '../middleware/auth.js'
import {
  registerFreelancer,
  updateSkills, listSkills,
  listServicePackages, createServicePackage, updateServicePackage, deleteServicePackage, purchaseServicePackage,
  listContracts, showContract,
  completeMilestone, approveMilestone,
  getEarnings,
} from '../controllers/freelancer.js'

const router = Router()

// ── Freelancer self-registration ──────────────────────────────────────────────
router.post('/register', authenticate, registerFreelancer)

// ── Skills ────────────────────────────────────────────────────────────────────
router.get('/skills', listSkills)
router.put('/workers/:workerId/skills', authenticate, updateSkills)

// ── Service packages ──────────────────────────────────────────────────────────
router.get('/workers/:workerId/packages', listServicePackages)
router.post('/workers/:workerId/packages', authenticate, createServicePackage)
router.put('/workers/:workerId/packages/:packageId', authenticate, updateServicePackage)
router.delete('/workers/:workerId/packages/:packageId', authenticate, deleteServicePackage)
router.post('/packages/:packageId/purchase', authenticate, purchaseServicePackage)

// ── Contracts ─────────────────────────────────────────────────────────────────
router.get('/contracts', authenticate, listContracts)
router.get('/contracts/:contractId', authenticate, showContract)

// ── Milestones ────────────────────────────────────────────────────────────────
router.patch('/milestones/:milestoneId/complete', authenticate, completeMilestone)
router.patch('/milestones/:milestoneId/approve', authenticate, approveMilestone)

// ── Earnings ──────────────────────────────────────────────────────────────────
router.get('/earnings', authenticate, getEarnings)

export default router
