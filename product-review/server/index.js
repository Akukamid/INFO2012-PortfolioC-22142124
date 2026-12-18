import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET || (await import('node:crypto')).randomBytes(32)

app.use(cors())
app.use(express.json())

// Middleware: verifies the JWT from the Authorization header.
// Sets req.user = { id } so route handlers know who is logged in.
function authenticate(req, res, next) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// ── Auth routes ───────────────────────────────────────────────────────────────

function sessionFor(user) {
  return {
    token: jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '2h' }),
    user: { id: user.id, name: user.name, email: user.email }
  }
}

app.post('/api/auth/login', async (req, res, next) => {
  const { email, password } = req.body ?? {}
  try {
    const user = typeof email === 'string'
      ? await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } })
      : null
    if (!user || typeof password !== 'string' || !await bcrypt.compare(password, user.passwordHash)) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    res.json(sessionFor(user))
  } catch (error) {
    next(error)
  }
})

app.post('/api/auth/register', async (req, res, next) => {
  const { name, email, password } = req.body ?? {}
  if (![name, email, password].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ error: 'Enter a name, email and password' })
  }
  if (Buffer.byteLength(password) > 72) {
    return res.status(400).json({ error: 'Password is too long' })
  }
  try {
    const passwordHash = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: { name: name.trim(), email: email.trim().toLowerCase(), passwordHash }
    })
    res.status(201).json(sessionFor(user))
  } catch (error) {
    if (error.code === 'P2002') return res.status(409).json({ error: 'Email already registered' })
    next(error)
  }
})

// ── Review routes ─────────────────────────────────────────────────────────────

// GET /api/reviews — returns all reviews from the database
app.get('/api/reviews', async (req, res) => {
  const reviews = await prisma.review.findMany({ orderBy: { createdAt: 'desc' } })
  res.json(reviews)
})

app.post('/api/reviews', authenticate, async (req, res, next) => {
  const { productTitle, reviewText, rating } = req.body ?? {}
  if (typeof productTitle !== 'string' || !productTitle.trim() || typeof reviewText !== 'string'
      || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Enter a product title, review and rating from 1 to 5' })
  }
  try {
    const review = await prisma.review.create({
      data: { productTitle: productTitle.trim(), reviewText, rating, userId: req.user.id }
    })
    res.status(201).json(review)
  } catch (error) {
    next(error)
  }
})

// Authentication alone left the detail route open to every signed-in account.
// A review author's details could be returned to someone else without permission.
// The owner check below returns 403 before sending another user's review.
app.get('/api/reviews/:id', authenticate, async (req, res, next) => {
  const id = Number(req.params.id)
  if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
    return res.status(404).json({ error: 'Not found' })
  }
  try {
    const review = await prisma.review.findUnique({ where: { id } })
    if (!review) return res.status(404).json({ error: 'Not found' })
    if (review.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' })
    res.json(review)
  } catch (error) {
    next(error)
  }
})

app.listen(3001, () => console.log('Server running on http://localhost:3001'))
