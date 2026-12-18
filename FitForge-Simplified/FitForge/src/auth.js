const LEGACY_USERS_KEY = 'fitforge-users'
const SESSION_KEY = 'fitforge-session'
const ITERATIONS = 600000

// These demo accounts belong to this browser. IndexedDB enforces unique emails.
function openAccounts() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('fitforge-accounts', 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore('users', { keyPath: 'email' })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function accessAccounts(mode, operation) {
  const db = await openAccounts()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('users', mode)
      const request = operation(transaction.objectStore('users'))
      transaction.oncomplete = () => resolve(request.result)
      transaction.onabort = () => reject(transaction.error)
    })
  } finally {
    db.close()
  }
}

async function hashPassword(password, salt, iterations) {
  if (!window.crypto?.subtle) {
    throw new Error('Open FitForge on localhost or HTTPS to use demo accounts.')
  }

  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']
  )
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256
  )
  return new Uint8Array(bits)
}

async function addAccount({ name, email, password }) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await hashPassword(password, salt, ITERATIONS)
  const account = { name, email, salt, hash, iterations: ITERATIONS }
  try {
    await accessAccounts('readwrite', (users) => users.add(account))
    return true
  } catch (error) {
    if (error.name === 'ConstraintError') return false
    throw error
  }
}

async function migrateAccounts() {
  const original = localStorage.getItem(LEGACY_USERS_KEY)
  if (!original) return

  const accounts = JSON.parse(original)
  if (!Array.isArray(accounts)) throw new Error('Invalid saved account list.')

  // A retry skips accounts already committed before an interruption.
  for (const account of accounts) {
    if (!account?.email || !account.name || typeof account.password !== 'string') {
      throw new Error('Invalid saved account.')
    }
    await addAccount({
      name: account.name,
      email: account.email.trim().toLowerCase(),
      password: account.password,
    })
  }

  if (localStorage.getItem(LEGACY_USERS_KEY) === original) {
    localStorage.removeItem(LEGACY_USERS_KEY)
  }
}

let migration
export function prepareAccounts() {
  if (!migration) {
    migration = migrateAccounts().finally(() => {
      migration = null
    })
  }
  return migration
}

export function getSession() {
  try {
    const user = JSON.parse(localStorage.getItem(SESSION_KEY))
    if (typeof user?.name !== 'string' || typeof user.email !== 'string') return null
    return { name: user.name, email: user.email }
  } catch {
    return null
  }
}

function saveSession({ name, email }) {
  const session = { name, email }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return session
}

export async function signup({ name, email, password }) {
  const profile = { name: name.trim(), email: email.trim().toLowerCase() }
  if (!profile.name) throw new Error('Enter your name.')
  if (!profile.email) throw new Error('Enter your email.')
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters.')
  }

  await prepareAccounts()
  const added = await addAccount({ ...profile, password })
  if (!added) throw new Error('An account with that email already exists.')
  return saveSession(profile)
}

export async function login({ email, password }) {
  await prepareAccounts()
  const normalizedEmail = email.trim().toLowerCase()
  const user = await accessAccounts('readonly', (users) => users.get(normalizedEmail))
  const invalidLogin = 'Email or password is incorrect.'
  if (!user) throw new Error(invalidLogin)

  const hash = await hashPassword(password, user.salt, user.iterations)
  if (hash.length !== user.hash.length || !hash.every((byte, index) => byte === user.hash[index])) {
    throw new Error(invalidLogin)
  }
  return saveSession(user)
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}
