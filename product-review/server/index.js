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

// Stub: returns success without saving anything
// TODO Task 3: replace this with prisma.review.create
app.post('/api/reviews', async (req, res) => {
  res.json({ success: true })
})

// GET /api/reviews/:id — returns a single review by ID
app.get('/api/reviews/:id', authenticate, async (req, res) => {
  const review = await prisma.review.findUnique({
    where: { id: parseInt(req.params.id) },
  })
  if (!review) return res.status(404).json({ error: 'Not found' })
  res.json(review) // ← No ownership check!
})

app.listen(3001, () => console.log('Server running on http://localhost:3001'))
