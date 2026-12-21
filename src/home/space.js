;(() => {
  const block = document.getElementById('workshop-space')
  if (!block || !window.IntersectionObserver) return
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        block.classList.add('entered')
        observer.disconnect()
      }
    },
    { threshold: 0.08 },
  )
  observer.observe(block)
})()
