import { Router } from 'express'
import {
  login,
  register,
  logout,
  me,
  forgotPassword,
  resetPassword,
  verifyAccount,
  resendVerification,
  googleAuthCallback,
  githubAuthCallback,
  unsubscribeReminders,
  refresh,
  sendOtp,
  verifyOtp,
} from '../controllers/auth.js'
import {
  setup2FA,
  enable2FA,
  verify2FA,
  verifyBackupCode,
  disable2FA,
  regenerateBackupCodes,
} from '../controllers/twoFactor.js'
import { authenticate } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { moderateAuthRateLimiter, strictAuthRateLimiter } from '../config/rateLimiter.js'
import passport from '../config/passport.js'
import {
  registerRules,
  loginRules,
  forgotPasswordRules,
  resetPasswordRules,
  verifyAccountRules,
  resendVerificationRules,
} from '../validations/index.js'

import { idempotency } from '../middleware/idempotency.js'

const router = Router()

// ── Google OAuth ──────────────────────────────────────────────────────────────
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }))
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: `${process.env.APP_URL}/en/auth/login?error=oauth-failed`, session: false }),
  googleAuthCallback,
)

// ── GitHub OAuth ──────────────────────────────────────────────────────────────
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }))
router.get(
  '/github/callback',
  passport.authenticate('github', { failureRedirect: `${process.env.APP_URL}/en/auth/login?error=oauth-failed`, session: false }),
  githubAuthCallback,
)

// ── Email / password ──────────────────────────────────────────────────────────
router.post('/login', strictAuthRateLimiter, validate(loginRules), login)
router.post('/register', moderateAuthRateLimiter, idempotency, validate(registerRules), register)

// Requires a valid JWT; revokes all refresh tokens on logout.
router.delete('/logout', authenticate, logout)

// Exchange a refresh token for a new access + refresh token pair.
router.post('/refresh', refresh)

// Returns the currently authenticated user's profile.
router.get('/me', authenticate, me)

// ── Email verification ────────────────────────────────────────────────────────
// Accepts ?token=<jwt> as a query param (email link) or a body field.
// Verifies the SHA-256 hash of the token against the stored hash, then marks
// the account as verified and clears the token fields.
router.put('/verify-account', validate(verifyAccountRules), verifyAccount)
router.post('/resend-verification', validate(resendVerificationRules), resendVerification)
router.post('/send-otp', moderateAuthRateLimiter, sendOtp)
router.post('/verify-otp', moderateAuthRateLimiter, verifyOtp)

// Unsubscribe from verification reminder emails via token in email link
router.get('/unsubscribe-reminders', unsubscribeReminders)

// ── Password reset ────────────────────────────────────────────────────────────
// Sends a reset link to the given email (always 200 to prevent enumeration).
router.post('/forgot-password', strictAuthRateLimiter, validate(forgotPasswordRules), forgotPassword)

// Validates the raw reset token (hashed and compared server-side), then
// updates the password and clears the reset token fields.
router.put('/reset-password', validate(resetPasswordRules), resetPassword)

// ── Two-Factor Authentication (TOTP) ─────────────────────────────────────────
router.post('/2fa/setup', authenticate, setup2FA)
router.post('/2fa/enable', authenticate, enable2FA)
router.post('/2fa/verify', verify2FA)
router.post('/2fa/verify-backup', verifyBackupCode)
router.delete('/2fa', authenticate, disable2FA)
router.post('/2fa/backup-codes/regenerate', authenticate, regenerateBackupCodes)

export default router
