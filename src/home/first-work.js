;(() => {
  const area = document.querySelector('.first-work'),
    items = area.querySelectorAll('img')
  function move(x, y) {
    items.forEach((el) => {
      let k = +el.dataset.depth
      el.style.translate = x * k + 'px ' + y * k + 'px'
      el.style.rotate = (x - y) * k * 0.14 + 'deg'
    })
  }
  area.onpointermove = (e) => {
    if (e.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    let r = area.getBoundingClientRect()
    move((2 * (e.clientX - r.left)) / r.width - 1, (2 * (e.clientY - r.top)) / r.height - 1)
  }
  area.onpointerleave = () => move(0, 0)
})()
