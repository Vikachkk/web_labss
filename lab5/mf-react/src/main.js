import { registerApplication, start, navigateToUrl } from 'single-spa'
import './styles.css'

registerApplication({
  name: 'mf-react',
  app: () => import(/* @vite-ignore */ '/mf-react.js'),
  activeWhen: '/react',
})

registerApplication({
  name: 'mf-vue',
  app: () => import(/* @vite-ignore */ '/mf-vue.js'),
  activeWhen: '/vue',
})

document.querySelectorAll('[data-spa-link]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault()
    navigateToUrl(link.getAttribute('href'))
  })
})

const home = document.getElementById('home')
function updateShell() {
  const path = window.location.pathname
  home.hidden = path !== '/'
  document.querySelectorAll('[data-spa-link]').forEach(link => {
    const href = link.getAttribute('href')
    const active = href === '/' ? path === '/' : path.startsWith(href)
    link.classList.toggle('active', active)
  })
}
window.addEventListener('single-spa:routing-event', updateShell)
updateShell()

start()