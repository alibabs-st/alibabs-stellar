import { resend } from './transport.js'
import { logger } from '../config/logger.js'

const APP_URL = process.env.APP_URL ?? 'http://localhost:3001'
const FROM = 'Alibabs <onboarding@resend.dev>'

// On Resend free tier, emails can only go to the account's verified address.
// Set DEV_EMAIL_OVERRIDE to redirect all outbound mail there during development.
const DEV_TO = process.env.DEV_EMAIL_OVERRIDE

async function send(to: string, subject: string, html: string) {
  const recipient = DEV_TO ?? to
  const { error } = await resend.emails.send({ from: FROM, to: recipient, subject, html })
  if (error) logger.error({ error }, '[mailer] Send failed')
}

export async function sendVerificationEmail(to: string, name: string, token: string) {
  await send(to, 'Verify your Alibabs email', `
    <p>Hi <strong>${name}</strong>,</p>
    <p>Click the link below to verify your email:</p>
    <p><a href="${APP_URL}/api/auth/verify-account?token=${token}">Verify my email</a></p>
    <p>Best regards,<br>Alibabs Team</p>
  `)
}

export async function sendPasswordResetEmail(to: string, name: string, token: string) {
  await send(to, 'Reset your Alibabs password', `
    <p>Hi <strong>${name}</strong>,</p>
    <p><a href="${APP_URL}/reset-password?token=${token}">Reset my password</a></p>
    <p>This link expires in 1 hour.</p>
    <p>Best regards,<br>Alibabs Team</p>
  `)
}

export async function sendWelcomeEmail(to: string, name: string) {
  await send(to, 'Welcome to Alibabs 🎉', `
    <p>Hi <strong>${name}</strong>, welcome to Alibabs!</p>
    <p><a href="${APP_URL}">Get started</a></p>
  `)
}

export async function sendOtpEmail(to: string, name: string, code: string) {
  await send(to, 'Your Alibabs verification code', `
    <p>Hi <strong>${name}</strong>,</p>
    <p>Your verification code is:</p>
    <h2 style="letter-spacing:8px;font-size:36px;color:#3b82f6;font-family:monospace">${code}</h2>
    <p>This code expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
    <p>Best regards,<br>Alibabs Team</p>
  `)
}

export async function sendContactRequestEmail(to: string, workerName: string, fromUserName: string) {
  await send(to, 'New contact request for your worker listing', `
    <p>Hi,</p>
    <p><strong>${fromUserName}</strong> has sent you a contact request for your <strong>${workerName}</strong> listing.</p>
    <p><a href="${APP_URL}/dashboard">View contact requests</a></p>
    <p>Best regards,<br>Alibabs Team</p>
  `)
}

export async function sendModerationEmail(to: string, firstName: string, status: 'approved' | 'rejected') {
  await send(to, `Your review has been ${status}`, `
    <p>Hi <strong>${firstName}</strong>, your review has been <strong>${status}</strong> by our moderation team.</p>
  `)
}

export async function sendInsuranceRenewalReminder(to: string, workerName: string, expiresAt: Date) {
  await send(to, `Insurance renewal required: ${workerName}`, `
    <p>The insurance document for <strong>${workerName}</strong> expires on <strong>${expiresAt.toDateString()}</strong>.</p>
    <p>Please upload a renewed document to keep the worker's profile active.</p>
    <p><a href="${APP_URL}/dashboard">Go to dashboard</a></p>
  `)
}

export async function sendVerificationStatusEmail(
  to: string, firstName: string, workerName: string,
  status: 'approved' | 'rejected', reviewNote?: string,
) {
  const action = status === 'approved' ? 'approved ✅' : 'rejected ❌'
  const noteHtml = reviewNote ? `<p><strong>Note:</strong> ${reviewNote}</p>` : ''
  await send(to, `Worker verification ${status}: ${workerName}`, `
    <p>Hi <strong>${firstName}</strong>,</p>
    <p>The verification request for <strong>${workerName}</strong> has been <strong>${action}</strong>.</p>
    ${noteHtml}
    <p><a href="${APP_URL}/dashboard">View your dashboard</a></p>
    <p>Best regards,<br>Alibabs Team</p>
  `)
}

export async function sendVerificationReminderEmail(
  to: string, name: string, token: string, unsubscribeToken: string,
) {
  const verifyLink = `${APP_URL}/api/auth/verify-account?token=${token}`
  const unsubscribeLink = `${APP_URL}/api/auth/unsubscribe-reminders?token=${unsubscribeToken}`
  await send(to, 'Reminder: verify your Alibabs email', `
    <p>Hi <strong>${name}</strong>,</p>
    <p>You registered on Alibabs but haven't verified your email yet.</p>
    <p><a href="${verifyLink}">Verify my email</a></p>
    <p>If you no longer want these reminders, <a href="${unsubscribeLink}">unsubscribe here</a>.</p>
    <p>Best regards,<br>Alibabs Team</p>
  `)
}
