import { registerApplication, start, navigateToUrl } from 'single-spa'
import './styles.css'

// МФ-бандлы лежат в /mfs и грузятся в рантайме.
// Импорт через переменную + @vite-ignore: Vite не анализирует его.
function loadMf(url) {
  return import(/* @vite-ignore */ url).catch(err => {
    // вместо пустоты показываем причину прямо на странице
    const host = document.getElementById('mf-host')
    if (host) {
      host.innerHTML =
        '<p class="mf-error">Не удалось загрузить ' + url + ': ' + err.message + '</p>'
    }
    throw err
  })
}

// Микрофронтенд React: активен на маршруте /react
registerApplication({
  name: 'mf-react',
  app: () => loadMf('/mfs/mf-react.js'),
  activeWhen: '/react',
})

// Микрофронтенд Vue: активен на маршруте /vue
registerApplication({
  name: 'mf-vue',
  app: () => loadMf('/mfs/mf-vue.js'),
  activeWhen: '/vue',
})

// Меню без перезагрузки страницы
document.querySelectorAll('[data-spa-link]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault()
    navigateToUrl(link.getAttribute('href'))
  })
})

// Подсветка активного пункта и скрытие домашней секции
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