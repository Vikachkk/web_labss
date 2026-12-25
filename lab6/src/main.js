import axios from 'axios'
import * as sso from './sso.js'
import './styles.css'

const view = document.getElementById('view')
const badge = document.getElementById('session-badge')
const logoutBtn = document.getElementById('nav-logout')
const toasts = document.getElementById('toasts')

const CLIENT_BY_PATH = { '/': 'app-a', '/app2': 'app-b' }
let countdownTimer = null
let renderSeq = 0 // защита от гонок: устаревший рендер не перетирает новый
let postsCache = []
let postsShown = 0
let postsLoading = false

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ))
}
function toast(text, kind = 'ok') {
  const el = document.createElement('p')
  el.className = 'toast toast-' + kind
  el.textContent = text
  toasts.appendChild(el)
  setTimeout(() => el.remove(), 4000)
}
function initials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}
function updateHeader() {
  const session = sso.getSession()
  badge.hidden = !session
  logoutBtn.hidden = !session
  if (session) badge.textContent = initials(session.name) + ' · ' + session.name
  document.querySelectorAll('[data-link]').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === location.pathname)
  })
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-link]')
  if (!a) return
  e.preventDefault()
  history.pushState(null, '', a.getAttribute('href'))
  render()
})
window.addEventListener('popstate', () => render())

logoutBtn.addEventListener('click', () => {
  sso.logout()
  localStorage.removeItem('tok_app-a')
  localStorage.removeItem('tok_app-b')
  toast('Сеанс SSO завершён во всех приложениях', 'warn')
  location.assign('/login?logged_out=1')
})

// Тихий вход: свой токен валиден? иначе сеанс провайдера активен?
// иначе — редирект к провайдеру с возвратом на эту страницу
async function ensureToken(clientId) {
  const stored = localStorage.getItem('tok_' + clientId)
  if (stored && await sso.verifyToken(stored, clientId)) return stored
  const session = sso.getSession()
  if (session) {
    const token = await sso.issueToken(session, clientId)
    localStorage.setItem('tok_' + clientId, token)
    return token
  }
  location.assign('/login?client_id=' + clientId +
    '&redirect_uri=' + encodeURIComponent(location.pathname))
  return null
}

const skeleton = '<section class="panel"><p class="skeleton-line"></p><p class="skeleton-line short"></p></section>'

async function render() {
  const seq = ++renderSeq
  clearInterval(countdownTimer)
  countdownTimer = null
  updateHeader()
  const path = location.pathname
  if (path === '/login') return renderLogin(seq)
  if (path === '/') return renderCabinet(seq)
  if (path === '/app2') return renderShowcase(seq)
  view.innerHTML = '<section class="panel"><h1>Страница не найдена</h1><p><a href="/" data-link>Вернуться в кабинет</a></p></section>'
}

async function renderLogin(seq) {
  const params = new URLSearchParams(location.search)
  const clientId = params.get('client_id') || 'app-a'
  const redirectUri = params.get('redirect_uri') || '/'

  // Сеанс провайдера уже активен — форма не нужна, выдаём токен тихо
  const session = sso.getSession()
  if (session && params.get('redirect_uri')) {
    const token = await sso.issueToken(session, clientId)
    if (seq !== renderSeq) return
    location.assign(redirectUri + '#token=' + token)
    return
  }

  view.innerHTML = `
    <section class="panel login-panel">
      <h1>Единый вход (SSO)</h1>
      <p class="muted">Один сеанс провайдера открывает оба приложения: кабинет и витрину сессии.</p>
      ${params.get('logged_out') ? '<p class="banner banner-warn">Вы вышли из всех приложений.</p>' : ''}
      <p class="banner banner-err" id="login-error" hidden></p>
      <form id="login-form" class="login-form">
        <label>Почта
          <input name="email" type="email" required autocomplete="username" placeholder="student@uni.ru">
        </label>
        <label>Пароль
          <input name="password" type="password" required autocomplete="current-password" placeholder="lab6">
        </label>
        <button class="btn" type="submit" id="login-submit">Войти через провайдер</button>
      </form>
      <section class="demo-creds">
        <h2>Демо-аккаунты</h2>
        <ul>
          <li><code>student@uni.ru</code> / <code>lab6</code> — студент</li>
          <li><code>admin@uni.ru</code> / <code>admin6</code> — админ</li>
        </ul>
      </section>
    </section>`
  const form = document.getElementById('login-form')
  const err = document.getElementById('login-error')
  const submit = document.getElementById('login-submit')
  form.addEventListener('submit', async e => {
    e.preventDefault()
    err.hidden = true
    submit.disabled = true
    submit.textContent = 'Проверяем…'
    try {
      const res = await sso.login(form.email.value.trim(), form.password.value)
      if (!res.ok) {
        err.textContent = res.error
        err.hidden = false
        return
      }
      const token = await sso.issueToken(res.session, clientId)
      location.assign(redirectUri + '#token=' + token)
    } catch (cryptoErr) {
      err.textContent = 'Не удалось выполнить вход: ' + cryptoErr.message
      err.hidden = false
    } finally {
      submit.disabled = false
      submit.textContent = 'Войти через провайдер'
    }
  })
}

async function renderCabinet(seq) {
  view.innerHTML = skeleton
  const token = await ensureToken('app-a')
  if (!token || seq !== renderSeq) return
  const claims = await sso.verifyToken(token, 'app-a')
  if (seq !== renderSeq) return
  view.innerHTML = `
    <section class="panel">
      <h1>Кабинет</h1>
      <article class="profile">
        <span class="avatar">${esc(initials(claims.name))}</span>
        <div class="profile-body">
          <h2>${esc(claims.name)}</h2>
          <p class="muted">${esc(claims.sub)}</p>
        </div>
        <span class="role role-${esc(claims.role)}">${claims.role === 'admin' ? 'админ' : 'студент'}</span>
      </article>
      <p class="muted">Данные ниже доступны только после SSO-входа.</p>
      <div id="posts-zone"></div>
    </section>`
  await loadPosts(seq)
}

async function loadPosts(seq) {
  const zone = document.getElementById('posts-zone')
  if (!zone) return
  postsLoading = true
  zone.innerHTML = '<p class="skeleton-line"></p><p class="skeleton-line"></p><p class="skeleton-line short"></p>'
  try {
    const res = await axios.get('https://jsonplaceholder.typicode.com/posts')
    if (seq !== renderSeq) return
    postsCache = res.data
    postsShown = 0
    paintPosts()
  } catch (err) {
    if (seq !== renderSeq) return
    const z = document.getElementById('posts-zone')
    if (!z) return
    z.innerHTML = '<p class="banner banner-err">Не удалось загрузить данные: ' +
      esc(err.message) + '</p><button class="btn" type="button" id="retry">Повторить</button>'
    document.getElementById('retry').addEventListener('click', () => loadPosts(seq))
  } finally {
    postsLoading = false
  }
}

function paintPosts() {
  const zone = document.getElementById('posts-zone')
  if (!zone) return
  postsShown = Math.min(postsShown + 10, postsCache.length)
  const items = postsCache.slice(0, postsShown).map(p => `
    <li><article class="post"><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></article></li>`).join('')
  zone.innerHTML = `
    <ul class="posts">${items}</ul>
    <p class="muted">Показано ${postsShown} из ${postsCache.length}</p>
    ${postsShown < postsCache.length ? '<button class="btn" type="button" id="more">Показать ещё</button>' : ''}`
  const more = document.getElementById('more')
  if (more) more.addEventListener('click', paintPosts)
}

async function renderShowcase(seq) {
  view.innerHTML = skeleton
  const token = await ensureToken('app-b')
  if (!token || seq !== renderSeq) return
  const claims = await sso.verifyToken(token, 'app-b')
  if (seq !== renderSeq) return
  view.innerHTML = `
    <section class="panel">
      <h1>Витрина сессии</h1>
      <p class="banner banner-ok">Второе приложение пустило вас без пароля: сеанс провайдера уже был активен — это и есть Single Sign-On.</p>
      <dl class="claims">
        <div><dt>Издатель (iss)</dt><dd>${esc(claims.iss)}</dd></div>
        <div><dt>Аудитория (aud)</dt><dd>${esc(claims.aud)}</dd></div>
        <div><dt>Субъект (sub)</dt><dd>${esc(claims.sub)}</dd></div>
        <div><dt>Роль</dt><dd>${esc(claims.role)}</dd></div>
        <div><dt>Токен истекает через</dt><dd id="ttl">…</dd></div>
      </dl>
      <p class="muted token-preview">Токен: ${esc(token.slice(0, 48))}…</p>
      <p><a class="btn" href="/" data-link>Открыть кабинет — вход уже не спросит</a></p>
    </section>`
  const tick = () => {
    const el = document.getElementById('ttl')
    if (!el || seq !== renderSeq) {
      clearInterval(countdownTimer)
      return
    }
    const left = claims.exp * 1000 - Date.now()
    if (left <= 0) {
      clearInterval(countdownTimer)
      toast('Токен истёк — выполняем тихий перевход', 'warn')
      render()
      return
    }
    const m = Math.floor(left / 60000)
    const s = Math.floor((left % 60000) / 1000)
    el.textContent = m + ' мин ' + String(s).padStart(2, '0') + ' с'
  }
  tick()
  countdownTimer = setInterval(tick, 1000)
}

// Приём токена из фрагмента URL после редиректа от провайдера
async function boot() {
  if (location.hash.startsWith('#token=')) {
    const token = location.hash.slice(7)
    const clientId = CLIENT_BY_PATH[location.pathname]
    const claims = clientId && await sso.verifyToken(token, clientId)
    history.replaceState(null, '', location.pathname)
    if (claims) {
      localStorage.setItem('tok_' + clientId, token)
      toast('SSO-токен принят: вход выполнен без пароля')
    } else {
      toast('Токен отклонён: подпись или срок неверны', 'err')
    }
  }
  await render()
}
boot()