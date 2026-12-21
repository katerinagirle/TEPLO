import '../stylesheets/teplo/base.css'
import '../stylesheets/teplo/components.css'
import '../stylesheets/teplo/date.css'
import '../stylesheets/teplo/shelf.css'
import '../stylesheets/teplo/shop.css'

const $ = (selector) => document.querySelector(selector)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
import setupMobileMenu from './mobile-menu.js'
setupMobileMenu(document.querySelector('header'))
const dialog = $('dialog')
const content = $('#content')
function openModal(title, photo = false) {
  dialog.classList.toggle('photo', photo)
  $('#modalTitle').textContent = title
  content.replaceChildren()
  if (!dialog.open) dialog.showModal()
  $('.close').focus({ preventScroll: true })
}
$('.close').onclick = () => dialog.close()
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close()
}
document.querySelectorAll('[data-info]').forEach((button) => {
  button.onclick = () => {
    openModal(button.textContent)
    content.textContent = 'Этот раздел пока не подключён.'
  }
})

;(() => {
  const goods = [
    ...[
      [146, 222, 281, 319],
      [284, 222, 420, 319],
      [145, 319, 281, 428],
      [284, 319, 419, 428],
    ].map((rect) => ['Кружка «Вместе»', 1800, ...rect]),
    ['Кружка «Синий кот»', 1800, 441, 236, 583, 324],
    ['Кружка «Миру мур»', 1800, 420, 324, 565, 429],
    ['Тарелка «Русалки»', 2600, 587, 170, 837, 418, 1],
    ['Тарелка «Девушка в цветах»', 2200, 837, 170, 1088, 418, 1],
    ['Лошадка', 2300, 1092, 236, 1256, 426],
    ['Пиала', 1400, 1296, 297, 1426, 363],
    ['Птичка', 1100, 1272, 352, 1381, 429],
    ['Пиала на ножках', 1600, 1401, 340, 1527, 427],
    ['Ваза «Тюльпаны»', 2900, 124, 482, 282, 773],
    ['Ваза «Солнце»', 2400, 319, 478, 466, 767],
    ['Стаканчик «Город»', 1200, 239, 711, 307, 782],
    ['Чашка «Калина»', 1500, 303, 700, 368, 778],
    ['Набор открыток', 650, 465, 537, 762, 773],
    ['Серьги', 1300, 795, 682, 866, 741],
    ['Брошь «Птица»', 950, 866, 685, 922, 740],
    ['Брошь «Тюльпан»', 950, 922, 685, 963, 741],
    ['Брошь «Цветок»', 950, 963, 687, 1006, 741],
    ['Тарелка «Курочки»', 2500, 1121, 526, 1336, 743, 1],
    ['Тарелка «Коты»', 2500, 1336, 529, 1551, 749, 1],
    ['Домик', 2800, 1017, 603, 1151, 771],
  ]
  const scene = document.querySelector('#scene'),
    tip = document.querySelector('#tip'),
    box = document.querySelector('#scroll')
  function center() {
    box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2
    box.scrollTop = (box.scrollHeight - box.clientHeight) / 2
  }
  center()
  let active
  function hide() {
    active = null
    tip.hidden = true
  }
  function show(b, price) {
    if (active === b) return
    hide()
    active = b
    tip.textContent = price.toLocaleString('ru-RU') + ' ₽'
    tip.hidden = false
    const r = b.getBoundingClientRect(),
      x = (Math.max(0, r.left) + Math.min(innerWidth, r.right)) / 2,
      w = tip.offsetWidth,
      h = tip.offsetHeight
    const left = Math.max(8, Math.min(x - w / 2, innerWidth - w - 8))
    tip.style.left = left + 'px'
    tip.style.setProperty('--pin', Math.max(10, Math.min(w - 10, x - left)) + 'px')
    const down = r.top < h + 105
    tip.classList.toggle('down', down)
    tip.style.top =
      Math.max(8, Math.min(innerHeight - h - 8, down ? r.bottom + 12 : r.top - h - 12)) + 'px'
  }
  for (const [name, price, x, y, r, d, round] of goods) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'hit'
    b.setAttribute('aria-label', name + ', ' + price + ' ₽')
    b.style.cssText =
      'left:' +
      x / 16.72 +
      '%;top:' +
      y / 9.41 +
      '%;width:' +
      (r - x) / 16.72 +
      '%;height:' +
      (d - y) / 9.41 +
      '%'
    if (round) b.style.clipPath = 'circle(50%)'
    scene.append(b)
    b.onpointerenter = (e) => {
      if (e.pointerType !== 'touch') show(b, price)
    }
    b.onpointerleave = (e) => {
      if (e.pointerType !== 'touch' && active === b) hide()
    }
    b.onfocus = () => {
      if (b.matches(':focus-visible')) show(b, price)
    }
    b.onblur = () => {
      if (active === b) hide()
    }
    b.onclick = () => show(b, price)
  }
  box.onscroll = hide
  window.addEventListener('resize', () => {
    hide()
    center()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hide()
  })
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.hit')) hide()
  })

  const intro = document.querySelector('#intro'),
    go = document.querySelector('#go'),
    story = document.querySelector('#story'),
    stage = document.querySelector('#stage')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  function render() {
    if (!story.isConnected) return
    const bar = document.querySelector('header').offsetHeight
    const p = Math.min(
      1,
      Math.max(
        0,
        (bar - story.getBoundingClientRect().top) / (story.offsetHeight - stage.offsetHeight),
      ),
    )
    const t = Math.min(1, p / 0.92)
    intro.style.opacity = reduced ? +(p < 0.5) : 1 - t * t * (3 - 2 * t)
    go.style.opacity = Math.max(0, 1 - p * 4)
    go.hidden = p >= 0.25
    const ready = reduced ? p >= 0.5 : t >= 1
    scene.classList.toggle('ready', ready)
    if (!ready || stage.getBoundingClientRect().top < bar - 1) hide()
  }
  window.addEventListener('scroll', render, { passive: true })
  window.addEventListener('resize', render)
  go.onclick = () =>
    window.scrollTo({
      top:
        story.offsetTop -
        document.querySelector('header').offsetHeight +
        story.offsetHeight -
        stage.offsetHeight,
      behavior: reduced ? 'instant' : 'smooth',
    })
  render()
})()
const grid = $('.wares')
const products = Array.from(grid.children)
const categories = Array.from(document.querySelectorAll('.types button'))
const sorting = Array.from(document.querySelectorAll('.sort button'))
let category = 0,
  sort = 0
function refresh() {
  categories.forEach((b, i) => b.setAttribute('aria-pressed', String(i === category)))
  sorting.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sort)))
  const list = products.filter(
    (el) =>
      !category ||
      (category === 7
        ? [0, 1, 5, 6, 7, 8, 11].includes(products.indexOf(el))
        : +el.dataset.cat === category),
  )
  if (sort) list.sort((a, b) => (a.dataset.price - b.dataset.price) * (sort === 1 ? 1 : -1))
  grid.replaceChildren(...list)
  $('#count').textContent =
    list.length +
    ' ' +
    (list.length === 1 ? 'изделие' : list.length < 5 ? 'изделия' : 'изделий')
  if (!motion.matches)
    list.forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 320, delay: i * 28, fill: 'backwards' },
      ),
    )
}
categories.forEach(
  (b, i) =>
    (b.onclick = () => {
      category = i
      refresh()
    }),
)
sorting.forEach(
  (b, i) =>
    (b.onclick = () => {
      sort = i
      refresh()
    }),
)
function footerCategory(id) {
  if (!grid.isConnected || !['ceramics', 'jewelry'].includes(id)) return
  category = id === 'jewelry' ? 3 : 7
  refresh()
  $('#store').scrollIntoView()
}
window.addEventListener('hashchange', () => footerCategory(location.hash.slice(1)))
window.addEventListener('storefilter', (e) => footerCategory(e.detail))
footerCategory(location.hash.slice(1))
products.slice(1).forEach(
  (item) =>
    (item.onclick = () => {
      openModal(item.querySelector('strong').textContent)
      const image = item.querySelector('img').cloneNode()
      image.className = 'preview'
      content.append(image)
      const row = document.createElement('div')
      row.className = 'amount'
      row.innerHTML =
        '<button aria-label="Уменьшить количество">−</button><output></output><button aria-label="Увеличить количество">+</button><strong></strong>'
      let n = 1
      const [minus, plus] = row.querySelectorAll('button')
      function total() {
        minus.disabled = n === 1
        row.querySelector('output').value = n
        row.querySelector('strong').textContent =
          (n * item.dataset.price).toLocaleString('ru-RU') + ' ₽'
      }
      minus.onclick = () => {
        n--
        total()
      }
      plus.onclick = () => {
        n++
        total()
      }
      total()
      const note = document.createElement('p')
      note.textContent = 'Онлайн-оплата пока не подключена.'
      content.append(row, note)
    }),
)
const authors = $('.authors')
const makers = Array.from(authors.querySelectorAll('button'))
function portrait(n) {
  authors.dataset.active = n
  makers.forEach((el, i) => el.setAttribute('aria-pressed', String(n === i)))
}
makers.forEach((btn, i) => {
  btn.onpointerenter = (e) => {
    if (e.pointerType === 'mouse') portrait(i)
  }
  btn.onpointerleave = (e) => {
    if (e.pointerType === 'mouse') portrait(-1)
  }
  btn.onfocus = () => {
    if (btn.matches(':focus-visible')) portrait(i)
  }
  btn.onblur = () => portrait(-1)
  btn.onclick = (e) => {
    if (e.pointerType !== 'mouse')
      portrait(btn.getAttribute('aria-pressed') === 'true' ? -1 : i)
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') portrait(-1)
})

import '../home/typography.css'
