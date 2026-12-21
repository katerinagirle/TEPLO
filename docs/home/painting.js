;(() => {
  const art = document.querySelector('.art'),
    im = art.querySelector('img'),
    canvas = document.createElement('canvas')
  canvas.width = 1402
  canvas.height = 1122
  canvas.style.cssText =
    'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none'
  canvas.setAttribute('aria-hidden', 'true')
  art.append(canvas)
  const c = canvas.getContext('2d'),
    navy = '#061c4b',
    cream = '#fff',
    blue = '#056ac1'
  c.lineJoin = 'round'
  c.lineCap = 'round'
  function paint(d, fill = null, weight = 0, color = navy) {
    const path = new Path2D(d)
    if (fill) {
      c.fillStyle = fill
      c.fill(path)
    }
    if (weight) {
      c.lineWidth = weight
      c.strokeStyle = color
      c.stroke(path)
    }
  }
  function line(d, w = 5, col = navy) {
    paint(d, null, w, col)
  }
  // Cache the original drawing once. Only connected areas of paper are tinted.
  const still = document.createElement('canvas')
  still.width = canvas.width
  still.height = canvas.height
  let ready = false
  function prepare() {
    const ctx = still.getContext('2d'),
      w = still.width,
      h = still.height
    ctx.drawImage(im, 0, 0)
    const pixels = ctx.getImageData(0, 0, w, h),
      data = pixels.data
    const queue = new Uint32Array(w * h),
      seen = new Uint8Array(w * h)
    let head = 0,
      end = 0
    function visit(i) {
      if (i < 0 || i >= seen.length || seen[i]) return
      seen[i] = 1
      const p = i * 4
      if (Math.min(data[p], data[p + 1], data[p + 2]) < 214) return
      data[p] = 247
      data[p + 1] = 244
      data[p + 2] = 236
      queue[end++] = i
    }
    for (const [x, y] of [
      [0, 0],
      [660, 760],
      [222, 826],
      [1182, 822],
      [912, 686],
      [450, 532],
      [906, 502],
      [814, 572],
      [960, 608],
      [516, 452],
      [892, 414],
      [420, 960],
      [926, 964],
      [1114, 966],
      [284, 958],
    ])
      visit(y * w + x)
    while (head < end) {
      const i = queue[head++]
      visit(i - 1)
      visit(i + 1)
      visit(i - w)
      visit(i + w)
    }
    ctx.putImageData(pixels, 0, 0)
    ready = true
  }
  function base() {
    c.clearRect(0, 0, 1402, 1122)
    c.drawImage(still, 0, 0)
    // Reconstruct the vase, table-side details and the edge of the canvas behind both moving arms.
    paint(
      'M446 389L452 381L492 407Q512 402 522 423L555 453L553 471L510 474L474 489L444 537L430 531L430 472L458 440L451 402Z',
      '#f7f4ec',
    )
    paint('M382 541L397 501L445 457L458 441L462 491L437 532L416 559L390 580Z', cream)
    paint('M440 404Q460 434 458 480L400 552L394 507L440 465Z', cream)
    line('M440 426L440 479', 4.5)
    line('M452 427Q460 454 460 484L430 530', 5)
    paint('M516 417Q487 446 488 490L507 491L527 463L537 428Z', cream)
    line('M518 415Q488 444 488 490', 5.7)
    paint('M501 444L527 430L550 437L556 479L559 501L517 501L516 478L500 476Z', cream)
    for (const [x, y] of [
      [527, 444],
      [513, 467],
    ]) {
      c.beginPath()
      c.arc(x, y, 4.35, 0, Math.PI * 2)
      c.fillStyle = blue
      c.fill()
    }
    paint(
      'M875 442L889 433Q896 395 935 405L975 390L983 401L953 422Q964 434 966 452L979 468L960 507L920 474L902 470L894 458L875 474Z',
      '#f7f4ec',
    )
    paint('M859 447L870 435L875 443L880 460L856 474L841 477L840 463L850 464Z', cream)
    line('M872 433L883 467', 5)
    line('M854 446L854 467M823 477L854 467', 3.6)
  }
  function point(arr, t) {
    let k = 1
    while (k < arr.length - 1 && arr[k][0] < t) k++
    const a = arr[k - 1],
      b = arr[k],
      u = (t - a[0]) / (b[0] - a[0]),
      v = u * u * (3 - 2 * u)
    return [a[1] + (b[1] - a[1]) * v, a[2] + (b[2] - a[2]) * v]
  }
  const left = [
    [0, 551, 483],
    [0.14, 535, 462],
    [0.25, 526, 450],
    [0.33, 530, 456],
    [0.45, 552, 485],
    [0.51, 553, 497],
    [0.63, 533, 489],
    [0.71, 526, 489],
    [0.8, 549, 495],
    [0.87, 538, 477],
    [1, 551, 483],
  ]
  const right = [
    [0, 855, 467],
    [0.2, 832, 474],
    [0.27, 825, 476],
    [0.4, 849, 469],
    [0.51, 866, 462],
    [0.61, 854, 467],
    [0.76, 835, 474],
    [0.86, 844, 471],
    [1, 855, 467],
  ]
  function leftArm(tx, ty) {
    const x = tx - 551,
      y = ty - 467
    paint(
      'M395 504 Q' +
        (430 + x * 0.5) +
        ' ' +
        (477 + y * 0.4) +
        ' ' +
        (453 + x) +
        ' ' +
        (451 + y) +
        ' L' +
        (480 + x) +
        ' ' +
        (460 + y) +
        ' Q' +
        (428 + x * 0.5) +
        ' ' +
        (559 + y * 0.2) +
        ' 390 579 Q375 553 395 504Z',
      cream,
      6,
    )
    c.save()
    c.translate(x, y)
    line('M452 391L533 456', 8)
    line('M507 432L531 452', 3, '#fff')
    paint('M529 453Q539 445 551 467Q529 467 529 453Z', blue, 3.3)
    paint(
      'M438 466Q454 454 458 438Q466 410 491 414Q506 415 510 429L505 434Q512 441 505 446Q510 452 501 455Q501 462 490 462Q484 478 469 481L459 497',
      cream,
      5.6,
    )
    line('M482 427Q495 422 505 434M484 439Q496 435 505 446M487 451Q495 447 501 455', 4)
    paint('M441 467L458 455L471 476L458 492L455 499L430 480Z', cream)
    c.restore()
  }
  function rightArm(tx, ty) {
    const x = tx - 855,
      y = ty - 467
    paint(
      'M978 470Q' +
        (956 + x * 0.5) +
        ' 456 ' +
        (956 + x) +
        ' ' +
        (439 + y) +
        'L' +
        (919 + x) +
        ' ' +
        (448 + y) +
        ' Q' +
        (929 + x * 0.6) +
        ' 469 959 503 Q974 496 978 470Z',
      cream,
      5.6,
    )
    c.save()
    c.translate(x, y)
    paint(
      'M955 442Q952 409 922 409Q898 405 893 433Q894 443 904 438L915 427L925 433L951 454',
      cream,
      5.3,
    )
    line('M873 458L973 398', 8)
    line('M874 458L968 401', 3.2, cream)
    paint('M855 467Q861 447 874 456Q879 467 855 470Z', blue, 3)
    paint(
      'M948 466Q924 478 921 456Q912 467 907 455Q900 458 898 445L906 439Q902 425 918 430L936 438L946 442',
      cream,
    )
    line(
      'M934 437L917 430Q907 426 906 435Q907 439 918 443Q926 446 920 456Q912 469 906 455Q900 457 898 445M920 456Q923 471 936 473M906 455L909 446',
      4.8,
    )
    c.restore()
  }
  function frame(t) {
    base()
    const l = (t / 5200) % 1,
      r = (t / 4130 + 0.13) % 1
    const [x, y] = point(left, l),
      [u, v] = point(right, r)
    c.save()
    c.beginPath()
    c.rect(517, 435, 39, 66)
    c.clip()
    c.globalAlpha = 0.24
    paint(
      'M551 483Q517 458 526 450Q543 448 551 483M554 498Q510 496 526 484Q541 479 554 498',
      '#7ab7df',
    )
    c.globalAlpha = 1
    function petal(d, p) {
      c.save()
      c.beginPath()
      c.rect(556 - 39 * p, 440, 40, 65)
      c.clip()
      paint(d, blue)
      c.restore()
    }
    petal(
      'M554 489Q516 460 526 453Q538 446 554 489',
      Math.min(1, 0.15 + Math.min(l / 0.24, 1) * 0.85, Math.max(0.15, (1 - l) * 6)),
    )
    petal(
      'M554 498Q511 498 526 484Q540 478 554 498',
      Math.max(0.15, Math.min(1, (l - 0.49) * 6, (1 - l) * 6)),
    )
    c.restore()
    line('M821 478Q845 469 872 463', 5, blue)
    line('M' + u + ' ' + (467 + (855 - u) * 0.3) + 'L872 463', 4.2, '#17418b')
    leftArm(x, y)
    rightArm(u, v)
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false,
    raf = 0,
    time = 0,
    last = 0
  function loop(now) {
    if (now - last > 32) {
      time += Math.min(now - last, 65)
      last = now
      frame(time)
    }
    raf = requestAnimationFrame(loop)
  }
  function update() {
    cancelAnimationFrame(raf)
    if (!im.naturalWidth) return
    if (!ready) prepare()
    im.style.opacity = 0
    if (calm.matches) {
      c.drawImage(still, 0, 0)
      return
    }
    if (visible && !document.hidden) {
      last = performance.now()
      frame(time)
      raf = requestAnimationFrame(loop)
    }
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    update()
  }).observe(art)
  calm.addEventListener('change', update)
  document.addEventListener('visibilitychange', update)
  im.addEventListener('load', update)
})()
