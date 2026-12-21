import '../stylesheets/teplo/base.css'
import '../stylesheets/teplo/components.css'
import '../stylesheets/teplo/date.css'

const $ = (selector) => document.querySelector(selector)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
import setupMobileMenu from './mobile-menu.js'
setupMobileMenu(document.querySelector('header'))
const dialog = $('dialog')
const content = $('#content')
function teploThanks() {
  openModal('Спасибо, что')
  const secondLine = document.createElement('span')
  secondLine.textContent = 'выбрали «Тепло»!'
  dialog.querySelector('#modalTitle').append(' ', secondLine)
  content.innerHTML =
    '<div class="thanks"><button type="button" class="pill">Вернуться на главную</button></div>'
  dialog.scrollTop = 0
  const done = content.querySelector('button')
  done.onclick = () => {
    dialog.close()
    location.assign('./home/index.html')
  }
  done.focus({ preventScroll: true })
}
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

const thumbs = Array.from(document.querySelectorAll('.thumbs button'))
const photo = $('#mainPhoto')
let selected = 0
function showPhoto(index) {
  selected = (index + thumbs.length) % thumbs.length
  const source = thumbs[selected].firstElementChild
  photo.src = source.src
  photo.alt = source.alt
  thumbs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)))
  if (!motion.matches) photo.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 220 })
}
thumbs.forEach((b, i) => (b.onclick = () => showPhoto(i)))
$('#next').onclick = () => showPhoto(selected + 1)
$('#prev').onclick = () => showPhoto(selected - 1)
$('.gallery').onkeydown = (e) => {
  if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault()
    showPhoto(selected + (e.key === 'ArrowRight' ? 1 : -1))
  }
}
let start
$('.stage').ontouchstart = (e) => (start = e.touches[0].clientX)
$('.stage').ontouchend = (e) => {
  const delta = e.changedTouches[0].clientX - start
  if (Math.abs(delta) > 50) showPhoto(selected + (delta < 0 ? 1 : -1))
}
;(() => {
  const story = document.querySelector('.story'),
    stage = document.querySelector('.pin'),
    words = [...document.querySelectorAll('.keyword')],
    scenes = [...document.querySelectorAll('.scene')],
    sentences = [...document.querySelectorAll('.sentence')],
    reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let queued = false
  const clamp = (x) => Math.min(1, Math.max(0, x))
  function draw() {
    queued = false
    if (!story.isConnected) return
    const travel = Math.max(1, story.offsetHeight - stage.offsetHeight),
      p = clamp(
        (parseFloat(getComputedStyle(stage).top) - story.getBoundingClientRect().top) / travel,
      ),
      raw = clamp(p) * 5
    const nearest = Math.min(4, Math.floor(raw))
    let weights = [0, 0, 0, 0, 0]
    weights[nearest] = 1
    const boundary = Math.round(raw)
    if (!reduced.matches && boundary > 0 && boundary < 5 && Math.abs(raw - boundary) < 0.36) {
      let t = clamp((raw - boundary + 0.36) / 0.72)
      t = t * t * (3 - 2 * t)
      weights.fill(0)
      weights[boundary - 1] = 1 - t
      weights[boundary] = t
    }
    const active = weights.indexOf(Math.max(...weights))
    words.forEach((w, i) => w.style.setProperty('--em', weights[i].toFixed(4)))
    scenes.forEach((img, i) => {
      img.style.opacity = weights[i].toFixed(4)
      img.setAttribute('aria-hidden', i === active ? 'false' : 'true')
    })
    sentences.forEach((el) => {
      const i = Number(el.dataset.reveal),
        delay = Number(el.dataset.delay || 0)
      let r = i === 0 || reduced.matches ? 1 : clamp((raw - i + 0.36 - delay) / 0.72)
      r = r * r * (3 - 2 * r)
      el.style.opacity = r.toFixed(4)
    })
    story.dataset.active = active
  }
  function request() {
    if (!queued) {
      queued = true
      requestAnimationFrame(draw)
    }
  }
  addEventListener('scroll', request, { passive: true })
  addEventListener('resize', request)
  reduced.addEventListener?.('change', request)
  draw()
})()
document.querySelectorAll('[data-book]').forEach(
  (b) =>
    (b.onclick = () => {
      openModal('Гончарное свидание')
      const now = new Date()
      const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
      content.innerHTML = `<form class="request">
 <p>5 600 ₽ за двоих · 2 часа</p>
 <div class="pair"><label>Желаемая дата<input type="date" name="day" min="${today}" required></label><label>Время<input type="time" name="time" required></label></div>
 <label>Ваше имя<input name="name" autocomplete="name" required pattern=".*[^ ]+.*"></label><label>Телефон<input type="tel" name="phone" autocomplete="tel" placeholder="+7 (___) ___-__-__" required pattern="(?:[^0-9]*[0-9]){10,15}[^0-9]*"></label>
 <label>Комментарий<textarea name="comment" rows="2" placeholder="По желанию"></textarea></label>
 <button class="pill">Записаться</button></form>`
      const form = content.querySelector('form')
      form.oninput = () => form.elements.time.setCustomValidity('')
      form.onsubmit = (e) => {
        e.preventDefault()
        const t = form.elements.time
        if (new Date(form.elements.day.value + 'T' + t.value) <= new Date()) {
          t.setCustomValidity('Выберите время позже текущего')
          t.reportValidity()
          return
        }
        teploThanks()
      }
    }),
)
document.querySelector('#wheelTime').onclick = () => {
  openModal('Расписание — Гончарный круг', true)
  const img = new Image()
  img.className = 'wheel'
  img.alt = 'Расписание занятий «Гончарный круг»'
  img.src = require('../media/poster1.webp')
  content.append(img)
}

document.querySelectorAll('[data-product]').forEach(
  (b) =>
    (b.onclick = () => {
      openModal(b.querySelector('strong').textContent)
      const img = b.querySelector('img').cloneNode()
      img.className = 'product'
      content.append(img, b.querySelector('small').cloneNode(true))
    }),
)

import '../home/typography.css'
