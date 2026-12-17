import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const CSS_URL = '/mf-react.css'

function injectStyles() {
  if (!document.querySelector(`link[data-mf-css="${CSS_URL}"]`)) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = CSS_URL
    link.dataset.mfCss = CSS_URL
    document.head.appendChild(link)
  }
}

let root = null

export function bootstrap() {
  return Promise.resolve()
}

// Монтируем в контейнер #mf-host от оркестратора:
// не зависим от того, какие props передаёт версия single-spa
export function mount() {
  const host = document.getElementById('mf-host')
  try {
    injectStyles()
    root = createRoot(host)
    root.render(<App />)
  } catch (err) {
    host.innerHTML = '<p class="mf-error">Ошибка mount React: ' + err.message + '</p>'
    throw err
  }
  return Promise.resolve()
}

export function unmount() {
  if (root) {
    root.unmount()
    root = null
  }
  return Promise.resolve()
}