// Демо-провайдер SSO (аналог Google Identity в миниатюре):
// хранит сеанс, выдаёт подписанные токены и проверяет их подпись.
const USERS = [
  { email: 'student@uni.ru', password: 'lab6', name: 'Вика Студентова', role: 'student' },
  { email: 'admin@uni.ru', password: 'admin6', name: 'Админ Кафедров', role: 'admin' },
]

const SESSION_KEY = 'sso_idp_session'
const SESSION_TTL = 30 * 60 * 1000 // сеанс провайдера: 30 минут
const TOKEN_TTL = 15 * 60 * 1000   // токен приложения: 15 минут
const ISS = 'lab6-idp'
const SECRET = 'lab6-demo-hmac-secret' // в проде секрет живёт только на сервере

const sleep = ms => new Promise(r => setTimeout(r, ms))

function bytesToB64url(bytes) {
  let s = ''
  bytes.forEach(b => { s += String.fromCharCode(b) })
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function encodeStr(str) {
  return bytesToB64url(new TextEncoder().encode(str))
}
function decodeStr(b64) {
  const pad = b64.replace(/-/g, '+').replace(/_/g, '/')
  const bin = atob(pad + '='.repeat((4 - (pad.length % 4)) % 4))
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)))
}
async function hmac(payloadB64) {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64))
  return bytesToB64url(new Uint8Array(sig))
}

// Сеанс провайдера: один на все приложения, переживает перезагрузку
export function getSession() {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY))
    if (!s || s.exp < Date.now()) {
      localStorage.removeItem(SESSION_KEY)
      return null
    }
    return s
  } catch {
    return null
  }
}

export async function login(email, password) {
  await sleep(350) // ощутимая проверка, как у настоящего провайдера
  const user = USERS.find(u => u.email === email && u.password === password)
  if (!user) return { ok: false, error: 'Неверная почта или пароль' }
  const session = {
    email: user.email, name: user.name, role: user.role,
    exp: Date.now() + SESSION_TTL,
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return { ok: true, session }
}

// Единый выход: гасим сеанс провайдера для всех приложений сразу
export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export async function issueToken(session, clientId) {
  const payload = {
    iss: ISS,
    sub: session.email,
    name: session.name,
    role: session.role,
    aud: clientId,
    exp: Math.floor((Date.now() + TOKEN_TTL) / 1000),
  }
  const p = encodeStr(JSON.stringify(payload))
  return p + '.' + (await hmac(p))
}

// Приложение доверяет токену только после проверки подписи, издателя,
// аудитории и срока действия
export async function verifyToken(token, clientId) {
  try {
    const [p, s] = token.split('.')
    if (!p || !s) return null
    if ((await hmac(p)) !== s) return null
    const claims = JSON.parse(decodeStr(p))
    if (claims.iss !== ISS || claims.aud !== clientId) return null
    if (claims.exp * 1000 < Date.now()) return null
    return claims
  } catch {
    return null
  }
}