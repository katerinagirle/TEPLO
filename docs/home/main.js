;(() => {
  const t = (t) => document.querySelector(t)
  function setupMobileMenu(header) {
    const button = header.querySelector('#toggle,.toggle')
    const panel = header.querySelector('#menu')
    button.textContent = ''
    const mobile = matchMedia('(max-width:980px)')
    function setOpen(open) {
      panel.classList.toggle('open', open)
      button.setAttribute('aria-expanded', String(open))
      button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню')
    }
    setOpen(false)
    button.addEventListener('click', () => setOpen(!panel.classList.contains('open')))
    function closeOutside(event) {
      if (
        header.isConnected &&
        panel.classList.contains('open') &&
        !button.contains(event.target)
      )
        setOpen(false)
    }
    document.addEventListener('click', closeOutside, true)
    document.addEventListener('keydown', (e) => {
      if (header.isConnected && e.key === 'Escape' && panel.classList.contains('open')) {
        setOpen(false)
        button.focus()
      }
    })
    header.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !header.contains(e.relatedTarget)) setOpen(false)
    })
    mobile.addEventListener('change', () => setOpen(false))
    window.addEventListener('pageshow', () => setOpen(false))
    header.closeMenu = () => setOpen(false)
  }
  setupMobileMenu(document.querySelector('header'))
  const o = t('.ticker')
  const message = o.firstElementChild
  // Keep the gap between copies independent of HTML indentation.
  message.textContent = message.textContent.trim() + '\u3000\u00a0'
  for (let i = 0; i < 5; i++) o.append(message.cloneNode(true))
  o.onclick = () => {
    const t = o.classList.toggle('paused')
    o.setAttribute('aria-label', (t ? 'Запустить' : 'Остановить') + ' бегущую строку')
  }
  const a = [
    'Лепка',
    'Керамика',
    'Мастерская',
    'Живопись',
    'Гончарный круг',
    'Занятие',
    'Керамическая фигурка',
    'Чашки',
    'Украшения',
    'Эмаль',
  ]
  function c(t, e) {
    for (const n of e) {
      const e = document.createElement('button')
      ;((e.dataset.filter =
        3 === n
          ? 'Живопись'
          : [8, 9].includes(n)
            ? 'Эмаль'
            : [2, 5].includes(n)
              ? 'Все направления'
              : 'Глина'),
        (e.innerHTML =
          '<img draggable="false" alt="' +
          a[n] +
          ' — выбрать занятие" src="assets/' +
          n +
          '.webp">'),
        t.append(e))
    }
  }
  c(t('.gallery'), [5, 6, 9, 7, 2])
  ;(() => {
    const q = (s, root = document) => root.querySelector(s)
    const all = (s, root = document) => [...root.querySelectorAll(s)]
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = matchMedia('(max-aspect-ratio:11/10)')
    const art = q('.objects')
    if (art) {
      // Centre x, centre y, diameter and angle in the final still life.
      // Travelling clockwise, the large pieces are anchored with small ones in the gaps.
      const table = [
        [52, 12, 8, -12],
        [66, 17, 10, 14],
        [77, 10, 7, -10],
        [90, 20, 15.5, -21],
        [72, 43, 7.6, 13],
        [85, 53, 16, 13],
        [96, 61, 8.5, -7],
        [87, 83, 13.4, 10],
        [68, 78, 11, -11],
        [58, 90, 6.8, -5],
        [45, 84, 13, -8],
        [32.8, 91, 7, 15],
        [27.5, 69.5, 10.6, 14],
        [12, 83, 15, -9],
        [4.6, 54, 7.8, -37],
        [17.5, 51.5, 14.6, -12],
        [28.5, 34, 8.5, 24],
        [10.5, 21, 17.4, -14],
        [25.8, 12.7, 8.2, 18],
        [39, 16.4, 12, -14],
      ]
      const tallTable = [
        [51, 22, 14, 6],
        [60, 8, 18, 12],
        [72.5, 18, 13, -15],
        [88, 9, 21, -24],
        [91, 27, 16, 12],
        [89, 74, 19.5, 12],
        [93, 47, 10, 15],
        [88, 90, 22, 10],
        [69, 80, 17, -10],
        [65, 94, 13, 6],
        [45, 87, 25, -8],
        [46, 73, 13, 7],
        [28, 78, 17, 11],
        [14, 92, 23, -15],
        [7.5, 53, 11, 10],
        [11, 73, 17, -14],
        [9, 33, 14, 0],
        [13, 12, 24, -15],
        [29, 24, 17, 14],
        [36, 7.5, 19, -13],
      ]
      // 20 marks allow five tips on the star and a single point at the foot of the heart.
      const right = [
        [0, -0.49],
        [0.29, -0.83],
        [0.66, -0.93],
        [0.94, -0.74],
        [1.04, -0.39],
        [0.98, -0.055],
        [0.835, 0.24],
        [0.64, 0.49],
        [0.43, 0.7],
        [0.21, 0.88],
        [0, 1.07],
      ]
      const heart = right.concat(
        right
          .slice(1, -1)
          .reverse()
          .map(([x, y]) => [-x, y]),
      )
      const count = heart.length,
        step = (Math.PI * 2) / count
      const point = (angle, r) => [Math.sin(angle) * r, -Math.cos(angle) * r]
      const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
      const clamp = (x) => Math.max(0, Math.min(1, x))
      const ease = (x) => x * x * (3 - 2 * x)
      const phase = (time, a, b) => ease(clamp((time - a) / (b - a)))
      const star = heart.map((v, i) => {
        const corner = (j) => point(j * step, j % 4 === 0 ? 1.07 : 0.555)
        return i % 2 ? mix(corner(i - 1), corner(i + 1), 0.5) : corner(i)
      })
      const pieces = all('.piece', art)
      const letter = q('.centerpiece')
      const duration = 8000,
        fade = 1050
      let timeline = [],
        width,
        height
      const stage = art.parentElement,
        anchors = []
      let frame = 0,
        pointer = null
      function resetPieces() {
        pointer = null
        for (const el of pieces) el.style.translate = ''
      }
      function repel() {
        frame = 0
        if (!pointer || calm.matches || stage.classList.contains('intro-running')) return
        const rect = art.getBoundingClientRect()
        pieces.forEach((el, i) => {
          const [x, y, size] = anchors[i]
          const dx = x + rect.left - pointer.clientX,
            dy = y + rect.top - pointer.clientY
          const d = Math.hypot(dx, dy),
            reach = Math.min(430, Math.max(165, width * 0.2 + size * 0.63))
          const force = (21 * (1 - ease(clamp(d / reach)))) / Math.max(32, d)
          el.style.translate = force ? dx * force + 'px ' + dy * force + 'px' : ''
        })
      }
      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch' || calm.matches) return
        pointer = e
        if (!frame) frame = requestAnimationFrame(repel)
      })
      stage.addEventListener('pointerleave', resetPieces)
      stage.addEventListener('pointercancel', resetPieces)
      function finishIntro() {
        stage.classList.remove('intro-running')
        repel()
      }
      stage.skipIntro = () => {
        if (stage.classList.contains('intro-running')) arrange(Infinity)
      }
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Tab') stage.skipIntro()
      })
      function arrange(clock = 0) {
        timeline.forEach((a) => a.cancel())
        timeline = []
        width = art.clientWidth
        height = art.clientHeight
        const small = mobile.matches
        const desk = small ? tallTable : table
        // On a tall screen the side pieces settle in the opposite order.
        const mobileOrder = [
          0, 1, 2, 3, 4, 6, 5, 8, 7, 9, 10, 11, 13, 12, 15, 14, 16, 17, 18, 19,
        ]
        const unit = Math.min(width, height * (small ? 0.62 : 2)) / 100
        const R = Math.min(width * 0.405, height * 0.391)
        const cx = width * 0.5,
          cy = height * 0.5
        const radiusX = Math.min(width * 0.418, Math.max(R * 1.85, width * 0.39))
        const run = !calm.matches && clock < duration + fade && !!art.animate
        resetPieces()
        stage.classList.toggle('intro-running', run)
        const start = art.ownerDocument?.timeline.currentTime
        function motion(target, keys, options) {
          const a = target.animate(keys, options)
          if (start != null) a.startTime = start - clock
          else a.currentTime = clock
          timeline.push(a)
        }
        pieces.forEach((el, i) => {
          const [ex, ey, d, rot] = desk[i]
          const target = [(ex * width) / 100, (ey * height) / 100, d * unit, rot]
          if (small && height / width < 1.65) {
            if (i === 0 || i === 2 || i === 4 || i === 16 || i === 18)
              target[1] -= height * 0.031
            if (i === 11 || i === 15 || i === 5) target[1] += height * 0.027
          }
          anchors[i] = target
          const size = Math.max(target[2], R * 0.46)
          el.style.width = el.style.height = size + 'px'
          el.style.left = el.style.top = -size / 2 + 'px'
          const transform = ([x, y, s, r]) =>
            'translate3d(' +
            x +
            'px,' +
            y +
            'px,0) rotate(' +
            r +
            'deg) scale(' +
            s / size +
            ')'
          el.style.transform = transform(target)
          el.style.opacity = 1
          if (!run || clock >= duration) return

          const index = small ? mobileOrder[i] : i
          const sign = i % 2 ? -1 : 1,
            offset = index % 5
          const accent = 1 + 0.1 * Math.cos(i * 2.79)
          function orbit(a) {
            a -= ((0.42 * (radiusX - R)) / (radiusX + R)) * Math.sin(2 * a)
            return [
              cx + radiusX * Math.sin(a),
              cy - (small ? Math.min(height * 0.375, R * 1.48) : R) * Math.cos(a),
              R * (small ? 0.415 : 0.45) * accent,
              rot * 0.62 + sign * 13 * Math.sin(2 * a),
            ]
          }
          const finalAngle = index * step
          const fromAngle = finalAngle - step * 8
          const group = Math.floor(index / 5)
          const line = ((group - 1) * Math.PI) / 2
          // Four shallow arcs enter from different edges in gently staggered lines.
          const ux = Math.sin(line),
            uy = -Math.cos(line)
          const outside = Math.min(
            (cx + R * 0.29) / Math.abs(ux),
            (cy + R * 0.29) / Math.abs(uy),
          )
          const origin = [
            cx + ux * outside + uy * (2 - offset) * R * 0.385,
            cy + uy * outside - ux * (2 - offset) * R * 0.385,
            R * (small ? 0.415 : 0.45) * accent,
            sign * (35 + offset * 7),
          ]
          const follow = group * 0.056 + offset * 0.014
          const shape = (xy, k, ang) => [
            cx + xy[0] * R * (small ? 1 : 1.16),
            cy + xy[1] * R,
            k * R * accent * 1.155,
            ang,
          ]
          const love = shape(heart[index], Math.abs(index - 10) <= 2 ? 0.27 : 0.306, rot * 0.53)
          const spark = shape(star[index], index % 4 === 0 ? 0.32 : 0.257, rot * 0.73)
          const keys = [],
            frames = 300
          for (let f = 0; f <= frames; f++) {
            const t = (f / frames) * 9.42
            let p
            if (t < 3.35) {
              const u = clamp((t - follow) / 1.46)
              const drift = phase(t, 0.52, 3.51)
              const a = fromAngle + step * 8 * drift
              const arrival = 1 - Math.pow(1 - u, 2.2)
              p = mix(origin, orbit(a), arrival)
              const bend = Math.sin(Math.PI * u) * R * (0.28 + 0.01 * offset)
              p[0] += bend * uy
              p[1] -= bend * ux
              p[3] += sign * 15 * Math.sin(Math.PI * u)
            } else if (t < 5.37) {
              const a = fromAngle + step * 8 * phase(t, 0.52, 3.51)
              const u = phase(t, 3.35, 4.57)
              p = mix(orbit(a), love, u)
              p[3] += sign * 8 * Math.sin(Math.PI * u)
            } else if (t < 7.48) {
              const u = phase(t, 5.37, 6.61)
              p = mix(love, spark, u)
              if (small) p[2] *= 1 - 0.14 * Math.sin(Math.PI * u)
              p[3] -= sign * 17 * Math.sin(Math.PI * u)
            } else {
              const delay = 0.1 + 0.082 * Math.cos(i * step * 5)
              const u = phase(t, 7.48 + delay, 9.21 + delay)
              const outward = orbit(finalAngle)
              const arcPoint = mix(outward, spark, 0.28)
              p = mix(mix(spark, arcPoint, u), mix(arcPoint, target, u), u)
              p[2] = spark[2] + (target[2] - spark[2]) * u * u * u
              p[3] = spark[3] + (target[3] - spark[3]) * u
              const arc = Math.sin(Math.PI * u)
              p[0] += R * 0.07 * Math.cos(finalAngle) * arc
              p[1] += R * 0.07 * Math.sin(finalAngle) * arc
              if (small && (i === 1 || i === 19)) p[0] += (i === 1 ? 1 : -1) * arc * R * 0.053
              if (!small) {
                if (i === 16) p[1] += arc * R * 0.029
                if (i === 17) p[1] -= arc * R * 0.132
                if (i === 4) p[1] += arc * R * 0.012
                if (i === 3) p[1] -= arc * R * 0.077
              }
              p[3] += sign * 19 * arc
            }
            keys.push({ transform: transform(p), offset: f / frames })
          }
          motion(el, keys, { duration, easing: 'linear' })
        })
        if (run) {
          motion(
            q('.wordmark', art.parentElement),
            [
              { opacity: 0, transform: 'translateY(14px) scale(.93)' },
              { opacity: 1, transform: 'scale(1)', offset: 0.07 },
              { opacity: 1, transform: 'scale(1)', offset: 0.905 },
              { opacity: 0, transform: 'scale(.94)' },
            ],
            { duration: duration + 90, fill: 'backwards' },
          )
          motion(
            letter,
            [
              { opacity: 0, transform: 'translateY(19px) scale(.978)', visibility: 'hidden' },
              {
                opacity: 0,
                transform: 'translateY(19px) scale(.978)',
                visibility: 'visible',
                offset: 0.001,
              },
              { opacity: 1, transform: 'translateY(0) scale(1)', visibility: 'visible' },
            ],
            {
              duration: fade,
              delay: duration,
              fill: 'backwards',
              easing: 'cubic-bezier(.22,.61,.25,1)',
            },
          )
        }
        if (run) timeline.at(-1).finished.then(finishIntro, () => {})
      }
      let firstVisit =
        !window.teploVisited && !['#about', '#gift', '#directions'].includes(location.hash)
      try {
        firstVisit = firstVisit && !sessionStorage.getItem('teplo:visited')
        sessionStorage.setItem('teplo:visited', '1')
      } catch {}
      window.teploVisited = true
      arrange(firstVisit ? 0 : Infinity)
      window.addEventListener('pagehide', stage.skipIntro)
      art.parentElement.classList.add('ready')
      let resize
      new ResizeObserver(() => {
        if (!art.isConnected) return
        if (art.clientWidth === width && art.clientHeight === height) return
        clearTimeout(resize)
        resize = setTimeout(() => arrange(timeline.at(-1)?.currentTime ?? Infinity), 85)
      }).observe(art)
      calm.addEventListener('change', () => arrange(Infinity))
    }
  })()
  const f = {
      'Свободная лепка': 'Глина',
      'Гончарный круг': 'Глина',
      'Горячая эмаль': 'Эмаль',
      Живопись: 'Живопись',
      'Гончарное свидание': 'Для двоих',
      'Вазы: ручная лепка': 'Глина',
      Светильник: 'Глина',
      'Курс по ручной лепке': 'Курсы',
      'Курс по гончарному кругу': 'Курсы',
    },
    m = t('dialog:not(#item-view)'),
    h = t('#filters'),
    g = t('#results')
  function x(t) {
    for (const e of h.children) e.setAttribute('aria-pressed', e.textContent === t)
    g.replaceChildren()
    for (const [n, o] of Object.entries(f))
      if (
        'Все направления' === t ||
        t === o ||
        ('Мастер-классы' === t && 'Курсы' !== o) ||
        ('Глина' === t && 'Для двоих' === o)
      ) {
        const t = document.createElement('button')
        ;((t.textContent = n),
          (t.onclick = () => {
            for (const e of g.children) e.setAttribute('aria-pressed', e === t)
            e.textContent = n + ' — онлайн-запись пока не подключена.'
          }),
          g.append(t))
      }
    const e = document.createElement('p')
    ;((e.textContent = g.childElementCount
      ? 'Выберите занятие. Онлайн-запись пока не подключена.'
      : 'Сезонное расписание пока не добавлено.'),
      g.append(e))
  }
  for (const t of [
    'Все направления',
    'Мастер-классы',
    'Глина',
    'Живопись',
    'Эмаль',
    'Для двоих',
    'Курсы',
    'Сезонные',
  ]) {
    const e = document.createElement('button')
    ;((e.textContent = t), (e.onclick = () => x(t)), h.append(e))
  }
  for (const n of document.querySelectorAll('[data-filter],[data-info]'))
    n.onclick = () => {
      t('#menu').contains(n) && t('#menu').classList.contains('open') && e.focus()
      const o = n.dataset.filter
      ;((h.hidden = !o),
        (t('#title').textContent = o ? 'Выберите мастер-класс' : n.ariaLabel || n.textContent),
        o ? x(o) : (g.textContent = 'Раздел пока не подключён к главной странице.'),
        m.showModal(),
        (m.scrollTop = 0))
    }
})()
