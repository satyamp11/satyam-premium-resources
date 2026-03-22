import express from 'express'
import { isEmail } from 'validator'
import rateLimit from 'express-rate-limit'
import Subscriber from '../models/Subscriber.js'

const router = express.Router()

// Rate limiter: max 5 subscribe attempts per IP per 15 minutes
const subscribeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

// POST /api/subscribe
router.post('/', subscribeLimiter, async (req, res) => {
  try {
    const { email } = req.body

    // Validate presence
    if (!email || typeof email !== 'string') {
      return res.status(400).json({ success: false, message: 'Email is required.' })
    }

    const cleanEmail = email.trim().toLowerCase()

    // Validate format
    if (!isEmail(cleanEmail)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' })
    }

    // Check for duplicate
    const existing = await Subscriber.findOne({ email: cleanEmail })
    if (existing) {
      return res.status(409).json({ success: false, message: 'This email is already subscribed!' })
    }

    // Save to DB
    const subscriber = new Subscriber({ email: cleanEmail })
    await subscriber.save()

    return res.status(201).json({
      success: true,
      message: 'Successfully subscribed! Welcome to StudyHive.',
    })
  } catch (err) {
    console.error('Subscribe error:', err)
    return res.status(500).json({ success: false, message: 'Server error. Please try again later.' })
  }
})

// GET /api/subscribe/count  (optional stats endpoint)
router.get('/count', async (req, res) => {
  try {
    const count = await Subscriber.countDocuments()
    res.json({ success: true, count })
  } catch {
    res.status(500).json({ success: false, message: 'Server error.' })
  }
})

export default router
