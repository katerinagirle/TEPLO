export default function setupMobileMenu(header) {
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
