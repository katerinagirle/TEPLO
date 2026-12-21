;(() => {
  const block = document.querySelector('#directions')
  const buttons = block.querySelectorAll('button')
  const set = (i) => {
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i))
    for (const g of block.querySelectorAll('.tp-images,.tp-copy'))
      Array.from(g.children).forEach((el, j) => el.setAttribute('aria-hidden', i !== j))
  }
  buttons.forEach((b, i) => {
    b.onpointerenter = (e) => {
      if (e.pointerType === 'mouse') set(i)
    }
    b.onclick = () => set(i)
    b.onfocus = () => set(i)
  })
})()
