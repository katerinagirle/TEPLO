import './clay.js'
import '../stylesheets/teplo/base.css'
import '../stylesheets/teplo/components.css'
import '../stylesheets/teplo/masterclasses.css'

const $ = (selector) => document.querySelector(selector)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
import setupMobileMenu from './mobile-menu.js'
setupMobileMenu(document.querySelector('header'));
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

const subjects = ['Ручная лепка', 'Гончарный круг', 'Горячая эмаль', 'Живопись']
function poster(index, source) {
  const from = source.getBoundingClientRect()
  const fromCard = dialog.open
  openModal('Расписание — ' + subjects[index], true)
  const image = new Image()
  image.alt = $('#modalTitle').textContent
  image.src = require('../media/poster' + index + '.webp')
  content.append(image)
  image.decode().then(() => {
    if (fromCard || motion.matches || !dialog.open || !image.isConnected) return
    const to = image.getBoundingClientRect()
    const dx = from.left + from.width / 2 - to.left - to.width / 2
    const dy = from.top + from.height / 2 - to.top - to.height / 2
    image.animate(
      [
        {
          transform: `translate(${dx}px,${dy}px) scale(${from.width / to.width})`,
        },
        { transform: 'none' },
      ],
      { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' },
    )
  })
}
subjects.forEach((name, i) => {
  const button = document.createElement('button')
  const image = new Image()
  image.src = require('../media/poster' + i + '.webp')
  image.alt = ''
  button.append(image, name)
  button.onclick = () => poster(i, image)
  $('.posters').append(button)
})

const categories = [
  'Все направления',
  'Мастер-классы',
  'Для двоих',
  'Курсы',
  'Сезонные',
]
const materials = ['Все', 'Глина', 'Живопись', 'Эмаль']
// Photo, title, price, category, material, matching schedule (when available)
const classes = [
  [8, 'Гончарный круг', 2500, 1, 1, 1],
  [7, 'Живопись', 2500, 1, 2, 3],
  [6, 'Горячая эмаль', 3000, 1, 3, 2],
  [5, 'Свободная лепка', 2100, 1, 1, 0],
  [4, 'Гончарное свидание', 5600, 2],
  [3, 'Вазы: ручная лепка', 3500, 1, 1, 0],
  [2, 'Светильник', 5000, 1, 1],
  [1, 'Курс по ручной лепке', 21000, 3],
  [0, 'Курс по гончарному кругу', 20000, 3],
  [10, 'Ёлочные игрушки', 2000, 4],
  [11, 'Домик-подсвечник', 2500, 4],
  [12, 'Роспись фарфоровой козочки', 2000, 4],
  [13, 'Роспись фарфоровой конфетки', 2000, 4],
  [14, 'Ватная игрушка на ёлку', 1900, 4],
]
let category = 0
function filters(container, names, select) {
  names.forEach((name, i) => {
    const button = document.createElement('button')
    button.textContent = name
    button.onclick = () => select(i)
    container.append(button)
  })
}
function render(type, material = 0) {
  category = type
  $('#materials').hidden = type !== 1
  for (const [id, value] of [
    ['#categories', type],
    ['#materials', material],
  ]) {
    Array.from($(id).children).forEach((b, i) =>
      b.setAttribute('aria-pressed', i === value),
    )
  }
  const visible = classes.filter(
    (item) =>
      (!type || item[3] === type) && (!material || item[4] === material),
  )
  const n = visible.length
  $('#count').textContent =
    n +
    ' ' +
    (n === 1
      ? 'занятие'
      : type === 3
        ? 'курса'
        : !type
          ? 'занятий и курсов'
          : n < 5
            ? 'мастер-класса'
            : 'мастер-классов')
  $('.cards').replaceChildren()
  visible.forEach(([id, title, price, , , schedule]) => {
    const button = document.createElement(id === 4 ? 'a' : 'button')
    const cost = price.toLocaleString('ru-RU') + ' ₽'
    button.dataset.photo = id
    button.innerHTML = `<span class="picture"><img alt="" src="${require('../media/card' + id + '.webp')}"></span>${title}<small>${cost}</small><span class="pill">Записаться</span>`
    if (id === 4) {
      button.href = './date.html'
      button.setAttribute('aria-label', 'Гончарное свидание — открыть мастер-класс')
    } else button.onclick = () => {
      openModal(title)
      content.innerHTML = `<p>${cost}</p><p>Онлайн-запись пока не подключена.</p>`
      const link = document.createElement('a')
      link.className = 'pill'
      link.href = '#schedule'
      link.textContent =
        'Расписание' + (schedule == null ? '' : ' · ' + subjects[schedule])
      link.onclick = (event) => {
        if (schedule == null) dialog.close()
        else {
          event.preventDefault()
          poster(schedule, link)
        }
      }
      content.append(link)
    }
    $('.cards').append(button)
  })
}
filters($('#categories'), categories, (i) => render(i))
filters($('#materials'), materials, (i) => render(category, i))
render(0)
$('#pair').onclick = () => render(2)
$('#group').onclick = () => {
  $('details:last-child').open = true
}
if(new URLSearchParams(location.search).has('pair')) render(2)

import '../home/typography.css'
