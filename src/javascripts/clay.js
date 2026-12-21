'use strict'
const stages = [
  [
    'Подготовка',
    'Разминаем глину и центрируем её на гончарном круге.',
    'Глина на гончарном круге',
  ],
  ['Раскрытие', 'Делаем углубление в центре, формируя будущее дно.', 'Появляется углубление'],
  ['Формирование', 'Поднимаем стенки и придаём кружке форму.', 'Стенки поднимаются'],
  [
    'Детали',
    'После подсыхания присоединяем ручку и выравниваем края.',
    'Кружка приобретает ручку',
  ],
  ['Готовая кружка', 'После сушки, обжига и глазуровки кружка готова.', 'Готовое изделие'],
]
const track = document.getElementById('track'),
  screen = track.firstElementChild,
  steps = document.getElementById('steps'),
  next = document.getElementById('next'),
  reduced = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  lerp = (a, b, t) => a + (b - a) * t,
  smooth = (t) => t * t * (3 - 2 * t)
let p = 0,
  active = -1
const stop = [0, 0.24, 0.49, 0.75, 1]
const buttons = stages.map(([label, desc], i) => {
  const b = document.createElement('button')
  b.type = 'button'
  b.className = 'step'
  b.innerHTML =
    '<span class="label"><span>' +
    label +
    '</span></span><span class="detail"><span>' +
    desc +
    '</span></span><span class="fill" aria-hidden="true"></span>'
  b.addEventListener('click', () => go(i))
  steps.append(b)
  return b
})
function go(i) {
  if (reduced.matches) {
    update(stop[i])
    return
  }
  window.scrollTo({
    top:
      track.offsetTop -
      document.querySelector('header').offsetHeight +
      stop[i] * Math.max(1, track.offsetHeight - screen.offsetHeight),
    behavior: 'smooth',
  })
}
next.addEventListener('click', () => go(active >= 4 ? 0 : active + 1))
function update(v) {
  p = clamp(v)
  let a = 0
  for (let i = 1; i < stop.length; i++) if (p >= (stop[i - 1] + stop[i]) / 2) a = i
  buttons.forEach((b, i) => {
    b.classList.toggle('active', i === a)
    b.classList.toggle('done', i < a)
    b.setAttribute('aria-expanded', String(i === a))

    let from = i === 0 ? 0 : (stop[i - 1] + stop[i]) / 2,
      to = i === 4 ? 1 : (stop[i] + stop[i + 1]) / 2
    b.querySelector('.fill').style.width = 100 * clamp((p - from) / (to - from)) + '%'
  })
  if (a !== active) {
    active = a

    next.innerHTML =
      a === 4
        ? 'Сначала <span aria-hidden="true">↑</span>'
        : 'Смотреть процесс <span aria-hidden="true">↓</span>'
  }

  draw(p)
}
let queued = false
function onscroll() {
  if (queued) return
  queued = true
  requestAnimationFrame(() => {
    queued = false
    if (!reduced.matches)
      update(
        (scrollY - (track.offsetTop - document.querySelector('header').offsetHeight)) /
          Math.max(1, track.offsetHeight - screen.offsetHeight),
      )
  })
}
addEventListener('scroll', onscroll, { passive: true })
// Scroll-scrubbed frames rendered from a deforming 3D mesh, served as separate WebP files.
const canvas = document.getElementById('scene'),
  ctx = canvas.getContext('2d', { alpha: true })
// Zero-padded filenames keep the scroll sequence in chronological order.
const images = require.context('../media/clay', false, /[.]webp$/)
const frameUrls = images
  .keys()
  .sort()
  .map((key) => images(key))
const frames = new Array(frameUrls.length)
let shown = -1
function loadFrame(i) {
  if (frames[i]) return frames[i]
  const img = new Image()
  frames[i] = img
  img.onload = () => {
    if (Math.abs(i - Math.round(p * (frameUrls.length - 1))) <= 2) draw(p)
  }
  img.src = frameUrls[i]
  return img
}
function draw(v) {
  if (!ctx) return
  const rect = canvas.getBoundingClientRect(),
    dpr = Math.min(devicePixelRatio || 1, 2),
    w = Math.max(1, Math.round(rect.width * dpr)),
    h = Math.max(1, Math.round(rect.height * dpr))
  const resized = canvas.width !== w || canvas.height !== h
  if (resized) {
    canvas.width = w
    canvas.height = h
    shown = -1
  }
  const target = Math.round(v * (frameUrls.length - 1))
  loadFrame(target)
  for (let d = 1; d <= 4; d++) {
    if (target - d >= 0) loadFrame(target - d)
    if (target + d < frameUrls.length) loadFrame(target + d)
  }
  let best = -1
  for (let d = 0; d < frames.length; d++) {
    for (const i of [target - d, target + d]) {
      const im = frames[i]
      if (im?.complete && im.naturalWidth) {
        best = i
        break
      }
    }
    if (best >= 0) break
  }
  if (best < 0 || (!resized && shown === best)) return
  shown = best
  const size = Math.min(w, h) * 1.02
  ctx.clearRect(0, 0, w, h)
  ctx.drawImage(frames[best], (w - size) / 2, (h - size) / 2, size, size)
}
// Prioritize the key stages; preload remaining frames independently of scroll.
for (const i of [0, 19, 39, 60, 80]) loadFrame(i)
let preload = 0
function prefetch() {
  for (let k = 0; k < 8 && preload < frameUrls.length; k++, preload++) loadFrame(preload)
  if (preload < frameUrls.length) setTimeout(prefetch, 30)
}
setTimeout(prefetch, 30)
new ResizeObserver(() => {
  draw(p)
}).observe(canvas)
reduced.addEventListener('change', () => (reduced.matches ? update(1) : onscroll()))
update(reduced.matches ? 1 : 0)
onscroll()

addEventListener('resize', onscroll)
