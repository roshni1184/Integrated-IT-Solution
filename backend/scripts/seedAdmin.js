import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import User from '../src/models/User.js'
import { connectDatabase } from '../src/config/database.js'

const { MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env
if (!MONGODB_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Set MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD before seeding.')
  process.exit(1)
}
if (ADMIN_PASSWORD.length < 14) {
  console.error('ADMIN_PASSWORD must contain at least 14 characters.')
  process.exit(1)
}
try {
  await connectDatabase()
  const email = ADMIN_EMAIL.trim().toLowerCase()
  const emailOwner = await User.findOne({ email })
  const existingAdmin = await User.findOne({ role: 'admin' }).sort({ createdAt: 1 })
  if (emailOwner && emailOwner.role !== 'admin') {
    console.error('The configured email belongs to a non-admin account; no changes were made.')
    process.exitCode = 1
  } else if (existingAdmin) {
    existingAdmin.name = ADMIN_NAME.trim()
    existingAdmin.email = email
    existingAdmin.passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12)
    existingAdmin.role = 'admin'
    existingAdmin.active = true
    await existingAdmin.save()
    console.info('Admin credentials updated from the environment file.')
  } else {
    await User.create({ name: ADMIN_NAME.trim(), email, passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12), role: 'admin' })
    console.info('Admin account created from the environment file.')
  }
} catch (error) {
  console.error('Admin seed failed:', error.message)
  process.exitCode = 1
} finally { await mongoose.disconnect() }
