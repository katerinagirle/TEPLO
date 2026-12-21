import '../stylesheets/teplo/base.css'
import '../stylesheets/teplo/components.css'
import '../stylesheets/teplo/rental.css'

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

let format = 0
const titles = ['Аренда помещения', 'Коворкинг']
function choose(value) {
  format = Number(value)
  document
    .querySelectorAll('.switch button')
    .forEach((el, i) => el.setAttribute('aria-pressed', i === format))
  document.querySelectorAll('.room img').forEach((el, i) => (el.hidden = i !== format))
  $('#rent').hidden = !!format
  $('#cowork').hidden = !format
}
document.querySelectorAll('[data-format]').forEach(
  (btn) =>
    (btn.onclick = () => {
      choose(btn.dataset.format)
      if (btn.closest('.options')) $('#formats').scrollIntoView()
    }),
)
document.querySelectorAll('[data-apply]').forEach(
  (button) =>
    (button.onclick = () => {
      openModal('Оставить заявку')
      content.innerHTML = `<form>
  <label>Формат<select name="type"><option>Аренда помещения</option><option>Коворкинг</option></select></label>
  <label>Мероприятие или занятие<input name="event" required></label>
  <label>Дата, время и продолжительность<input name="when" required></label>
  <label>Количество гостей<input name="guests" type="number" min="1" value="1" required></label>
  <label>Материалы и оборудование<textarea name="tools" rows="2"></textarea></label>
  <button class="pill">Отправить</button></form>`
      const form = content.querySelector('form')
      form.elements.type.selectedIndex = format
      form.onsubmit = (e) => {
        e.preventDefault()
        teploThanks()
      }
    }),
)

import '../home/typography.css'
