import '../stylesheets/teplo/base.css'
import '../stylesheets/teplo/components.css'
import '../stylesheets/teplo/gifts.css'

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

;(() => {
  const root = document.querySelector('.journey'),
    bar = () => document.querySelector('header').offsetHeight
  const $ = (s) => root.querySelector(s),
    buttons = [...root.querySelectorAll('button')],
    images = [...root.querySelectorAll('img')],
    motion = matchMedia('(prefers-reduced-motion:reduce)'),
    mobile = matchMedia('(max-aspect-ratio: 1/1)'),
    line = $('#line'),
    flight = $('#flight'),
    stage = $('.stage'),
    len = line.getTotalLength()
  $('#thread').setAttribute('d', line.getAttribute('d'))
  const clamp = (x) => Math.min(1, Math.max(0, x)),
    ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x)),
    range = () => root.offsetHeight - $('section').offsetHeight
  let pending = 0,
    t0 = performance.now(),
    active = -1
  function render() {
    if (!root.isConnected) return
    let p = clamp((bar() - root.getBoundingClientRect().top) / range()),
      step = p < 0.245 ? 0 : p < 0.72 ? 1 : 2
    // Update the denomination before the reduced-motion position snaps to a step.
    const amount = $('#flight strong')
    const value = (p < 0.41 ? 1 : p < 0.495 ? 2 : 3) + ' 000 ₽'
    if (amount.textContent !== value) amount.textContent = value
    if (motion.matches) p = [0, 0.5, 1][step]
    if (active !== step) {
      active = step
      buttons.forEach((b, i) => b.setAttribute('aria-current', i === step))
    }
    let intro = motion.matches ? 1 : ease((performance.now() - t0) / 850),
      fan = intro * (1 - ease(p / 0.14)),
      a = ease((p - 0.11) / 0.285),
      b = ease((p - 0.58) / 0.28),
      flip = ease((p - 0.17) / 0.205),
      write = ease((p - 0.86) / 0.1)
    let mid = 0.5,
      progress = mid * a + (1 - mid) * b,
      pt = line.getPointAtLength(progress * len),
      narrow = mobile.matches
    line.style.strokeDashoffset = 1 - progress
    $('.track').style.opacity = narrow ? 0.55 : 1
    let x = narrow ? 50 + 8 * Math.sin(progress * 2 * Math.PI) : pt.x / 10,
      y = narrow ? 52 - 10 * Math.sin(progress * 2 * Math.PI) ** 2 : Math.max(37, pt.y / 2.4)
    flight.style.left = x + '%'
    flight.style.top = y + '%'
    flight.style.transform =
      'translate(-50%,-50%) rotateZ(' +
      (-13 * Math.sin(a * Math.PI) + 11 * Math.sin(b * Math.PI)) +
      'deg) rotateY(' +
      180 * flip +
      'deg)'
    images.forEach((el, i) => {
      let k = [-1, 1, 0][i]
      el.style.transform =
        'translate(' +
        k * 14 * fan +
        '%,' +
        (k ? 2 : -5) * fan +
        '%) rotate(' +
        k * 15 * fan +
        'deg) translateZ(' +
        i +
        'px)'
      el.style.visibility = flip > 0.55 ? 'hidden' : 'visible'
    })
    const shrink = ease((p - 0.58) / 0.24)
    $('strong').style.fontSize = (narrow ? 14 : 5.45) * (1 - 0.48 * shrink) + 'cqw'
    $('strong').style.top = 50 - 18 * shrink + '%'
    $('em').style.clipPath = 'inset(0 ' + 100 * (1 - write) + '% 0 0)'
    $('#heart path').style.strokeDashoffset = 1 - ease((p - 0.955) / 0.045)
    if (intro < 1 && !pending)
      pending = requestAnimationFrame(() => {
        pending = 0
        render()
      })
  }
  buttons.forEach(
    (el, i) =>
      (el.onclick = () =>
        scrollTo({
          top: scrollY + root.getBoundingClientRect().top - bar() + (range() * i) / 2,
          behavior: motion.matches ? 'instant' : 'smooth',
        })),
  )
  addEventListener('scroll', render, { passive: true })
  addEventListener('resize', render)
  motion.onchange = render
  render()
})()
;(() => {
  const sky = document.querySelector('.tgSky')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  document.querySelectorAll('.choices .pick').forEach((pick) => {
    pick.onclick = () => {
      const front = pick.closest('article').querySelector('.turn img')
      openModal('Бумажный сертификат')
      content.innerHTML = `<form class="request">
   <div class="preview"><img alt=""><strong></strong></div>
   <label>Номинал<select name="amount">${[1, 2, 3, 4, 5, 6, 7, 8, 10].map((v) => '<option>' + v + ' 000 ₽</option>').join('')}</select></label>
   <label>Пожелание получателю<textarea name="wish" rows="2" maxlength="160" placeholder="По желанию"></textarea></label>
   <label>Ваше имя<input name="name" autocomplete="name" required pattern=".*[^ ]+.*"></label><label>Телефон<input type="tel" name="phone" autocomplete="tel" placeholder="+7 (___) ___-__-__" required pattern="(?:[^0-9]*[0-9]){10,15}[^0-9]*"></label>
   <button class="pill">Оформить заказ</button></form>`
      content.querySelector('img').src = front.src
      content.querySelector('strong').textContent = pick.querySelector('strong').textContent
      content.querySelector('form').onsubmit = (e) => {
        e.preventDefault()
        teploThanks()
      }
    }
  })
  sky.querySelector('button').onclick = () =>
    document
      .querySelector('.giftpage .collection')
      .scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' })
  sky.querySelectorAll('a,button').forEach((el) => {
    el.onpointermove = (e) => {
      if (e.pointerType === 'touch' || reduced.matches) return
      const r = el.getBoundingClientRect()
      el.classList.add('over')
      el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 29 + 'deg')
      el.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 24 + 'deg')
    }
    el.onpointercancel = el.onpointerleave = () => {
      el.classList.remove('over')
      el.style.removeProperty('--rx')
      el.style.removeProperty('--ry')
    }
  })
})()
document.querySelectorAll('.swipe').forEach((el) => {
  let start = 0,
    ready = 0,
    swiped = false
  const turn = (on) => el.setAttribute('aria-pressed', String(on))
  el.onpointerenter = (e) => {
    if (e.pointerType !== 'mouse') return
    start = e.clientX
    ready = performance.now() + 430
  }
  el.onpointermove = (e) => {
    if (e.pointerType !== 'mouse') return
    if (performance.now() < ready) {
      start = e.clientX
      return
    }
    if (Math.abs(e.clientX - start) > el.clientWidth * 0.14) turn(true)
  }
  el.onpointerleave = (e) => {
    if (e.pointerType === 'mouse') turn(false)
  }
  el.onpointerdown = (e) => {
    start = e.clientX
    swiped = false
  }
  el.onpointerup = (e) => {
    if (e.pointerType === 'touch' && Math.abs(e.clientX - start) > 32) {
      swiped = true
      el.classList.add('flat')
      turn(el.getAttribute('aria-pressed') !== 'true')
    }
  }
  el.onclick = (e) => {
    if (swiped) {
      swiped = false
      return
    }
    if (e.pointerType === 'touch' && !el.classList.contains('flat')) el.classList.add('flat')
    else turn(el.getAttribute('aria-pressed') !== 'true')
  }
  el.onblur = () => {
    el.classList.remove('flat')
    turn(false)
  }
})

import '../home/typography.css'
