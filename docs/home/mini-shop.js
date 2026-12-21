;(() => {
  const shop = document.querySelector('#mini-shop'),
    dialog = shop.querySelector('dialog')
  let qty, price
  function update() {
    dialog.querySelector('b').textContent = qty
    dialog.querySelector('[data-minus]').disabled = qty <= 1
    dialog.querySelector('output').textContent = (price * qty).toLocaleString('ru-RU') + ' ₽'
  }
  function clear() {
    shop.querySelectorAll('.show-alt').forEach((el) => el.classList.remove('show-alt'))
  }
  for (const button of shop.querySelectorAll('.shelf-item')) {
    button.addEventListener('click', (e) => {
      const preview = button.classList.contains('show-alt')
      clear()
      if (
        e.detail &&
        (e.pointerType === 'touch' || matchMedia('(hover:none)').matches) &&
        !preview
      ) {
        button.classList.add('show-alt')
        return
      }
      dialog.querySelector('h3').textContent = button.dataset.title
      dialog.querySelector('img').src = button.querySelector('img').src
      qty = 1
      price = Number(button.dataset.price)
      update()
      dialog.showModal()
    })
  }
  dialog.querySelector('[data-minus]').onclick = () => {
    qty = Math.max(1, qty - 1)
    update()
  }
  dialog.querySelector('[data-plus]').onclick = () => {
    qty++
    update()
  }
  dialog.querySelector('.dismiss').onclick = () => dialog.close()
  dialog.onclick = (e) => {
    const r = dialog.getBoundingClientRect()
    if (
      e.target === dialog &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      dialog.close()
  }
  shop.addEventListener('focusout', (e) => {
    if (!shop.contains(e.relatedTarget) && e.relatedTarget) clear()
  })
})()
