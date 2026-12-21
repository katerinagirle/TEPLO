import '../stylesheets/teplo/base.css'
import '../stylesheets/teplo/components.css'
import '../stylesheets/teplo/date.css'
import '../stylesheets/teplo/plate.css'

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
  photo.style.objectPosition = selected === 1 ? '50% 69%' : 'center'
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
document.querySelectorAll('[data-product]').forEach(
  (b) =>
    (b.onclick = () => {
      openModal(b.querySelector('strong').textContent)
      const img = b.querySelector('img').cloneNode()
      img.className = 'product'
      content.append(img, b.querySelector('small').cloneNode(true))
    }),
)
$('#buy').onclick = () => {
  openModal('Тарелочка керамика')
  content.innerHTML = `<div class="order"><img src="${photo.src}" alt=""><div>
    <p>Количество</p>
    <div class="quantity"><button aria-label="Уменьшить количество">−</button><output>1</output><button aria-label="Увеличить количество">+</button></div>
    <p aria-live="polite" id="total"></p></div></div>
    <button class="pill">Оформить заказ</button>`
  let count = 1
  const [less, more, close] = content.querySelectorAll('button')
  function refresh() {
    less.disabled = count === 1
    content.querySelector('output').value = count
    content.querySelector('#total').textContent =
      'Итого ' + (count * 2000).toLocaleString('ru-RU') + ' ₽'
  }
  less.onclick = () => {
    count--
    refresh()
  }
  more.onclick = () => {
    count++
    refresh()
  }
  close.onclick = teploThanks
  refresh()
}

import '../home/typography.css'
