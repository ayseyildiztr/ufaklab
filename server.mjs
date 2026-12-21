import express from 'express'
import { DatabaseSync } from 'node:sqlite'
import crypto from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const port = process.env.PORT || 3001
const db = new DatabaseSync('ufaklab.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`)

app.use(express.json({ limit: '1mb' }))

const hashPassword = (password, salt) =>
  crypto.scryptSync(password, salt, 64).toString('hex')

const makeToken = () => crypto.randomBytes(32).toString('hex')

const createSession = (user) => {
  const token = makeToken()
  db.prepare('INSERT INTO sessions (token, user_id) VALUES (?, ?)').run(token, user.id)
  return { token, user: { id: user.id, name: user.name, email: user.email } }
}

app.post('/api/register', (req, res) => {
  const name = String(req.body.name || '').trim()
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')

  if (!name || !email || password.length < 6) {
    return res.status(400).json({ error: 'Ad, geçerli e-posta ve en az 6 karakterlik şifre gerekli.' })
  }

  try {
    const salt = crypto.randomBytes(16).toString('hex')
    const passwordHash = hashPassword(password, salt)
    const result = db.prepare(
      'INSERT INTO users (name, email, password_hash, password_salt) VALUES (?, ?, ?, ?)'
    ).run(name, email, passwordHash, salt)
    const user = { id: Number(result.lastInsertRowid), name, email }
    return res.status(201).json(createSession(user))
  } catch (error) {
    if (String(error).includes('UNIQUE')) {
      return res.status(409).json({ error: 'Bu e-posta adresiyle kayıtlı bir hesap bulunuyor.' })
    }
    console.error(error)
    return res.status(500).json({ error: 'Hesap oluşturulurken bir hata oluştu.' })
  }
})

app.post('/api/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const password = String(req.body.password || '')
  const user = db.prepare(
    'SELECT id, name, email, password_hash, password_salt FROM users WHERE email = ?'
  ).get(email)

  if (!user) {
    return res.status(401).json({ error: 'E-posta adresi veya şifre hatalı.' })
  }

  const candidateHash = hashPassword(password, user.password_salt)
  const valid = crypto.timingSafeEqual(
    Buffer.from(candidateHash, 'hex'),
    Buffer.from(user.password_hash, 'hex')
  )
  if (!valid) {
    return res.status(401).json({ error: 'E-posta adresi veya şifre hatalı.' })
  }
  return res.json(createSession(user))
})

app.post('/api/logout', (req, res) => {
  const token = req.body.token
  if (typeof token === 'string') {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token)
  }
  res.json({ ok: true })
})

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.join(__dirname, 'dist')
app.use(express.static(distPath))
app.use((_req, res) => res.sendFile(path.join(distPath, 'index.html')))

app.listen(port, () => {
  console.log(`Ufaklab server: http://127.0.0.1:${port}`)
})
