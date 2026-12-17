import { createApp } from 'vue'
import App from './App.vue'

const CSS_URL = '/mf-vue.css'

function injectStyles() {
  if (!document.querySelector(`link[data-mf-css="${CSS_URL}"]`)) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = CSS_URL
    link.dataset.mfCss = CSS_URL
    document.head.appendChild(link)
  }
}

let app = null

export function bootstrap() {
  return Promise.resolve()
}

export function mount() {
  const host = document.getElementById('mf-host')
  try {
    injectStyles()
    app = createApp(App)
    app.mount(host)
  } catch (err) {
    host.innerHTML = '<p class="mf-error">Ошибка mount Vue: ' + err.message + '</p>'
    throw err
  }
  return Promise.resolve()
}

export function unmount() {
  if (app) {
    app.unmount()
    app = null
  }
  return Promise.resolve()
}