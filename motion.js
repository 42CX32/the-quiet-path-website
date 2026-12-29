'use strict'

// One scheduled update per scroll frame, no idle animation loop.
const home = $('#home')
const parallax = all('.land-art,.framed img')
let scheduled = false
function onScroll() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(() => {
    scheduled = false
    scrollState()
    if (motionQuery.matches) return
    if (scrollY <= home.offsetHeight) {
      home.style.setProperty('--depth', (scrollY * .17) + 'px')
    }
    for (const layer of parallax) {
      const rect = layer.parentElement.getBoundingClientRect()
      if (rect.top < innerHeight && rect.bottom > 0) {
        const fraction = (innerHeight - rect.top) / (innerHeight + rect.height)
        layer.style.setProperty('--offset', ((fraction - .5) * 11) + '%')
      }
    }
  })
}
window.addEventListener('scroll', onScroll, {passive:true})
window.addEventListener('resize', onScroll)
motionQuery.addEventListener('change', onScroll)
onScroll()

if ('IntersectionObserver' in window) {
  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('seen')
      reveals.unobserve(entry.target)
    }
  }, {rootMargin: '0px 0px 3% 0px'})
  for (const item of all('.text > *, .reveal-art, .kicker, .gallery-intro, #features li, #developer .wrap > :not(.sparks), .methods, footer > *')) {
    if (!item.matches('.reveal-art')) item.classList.add('reveal')
    item.style.setProperty('--lag', Math.min(3, [...item.parentNode.children].indexOf(item)) * .08 + 's')
    reveals.observe(item)
  }
  const pause = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('asleep', !entry.isIntersecting)
  })
  for (const item of all('#home,.land-art,.framed,#developer')) pause.observe(item)
} else {
  all('.reveal-art').forEach(el => el.classList.add('seen'))
}

for (const bed of all('.sparks')) {
  const count = innerWidth < 720 ? 22 : 46
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('i')
    const x = Math.random() * 100
    let y = 12 + Math.random() * 84
    if (x > 6 && x < 54 && y > 27 && y < 74) y = i % 2 ? y / 3 : 76 + Math.random() * 18
    if (i % 10 === 0) dot.className = 'leaf'
    dot.style.cssText = 'left:' + x + '%;top:' + y + '%;--size:' + (i % 4 + 1) +
      'px;--period:' + (6 + Math.random() * 9) + 's;--delay:-' + (Math.random() * 24) +
      's;--drift:' + (Math.random() * 75 - 32) + 'px'
    bed.append(dot)
  }
}

const glow = $('.firefly')
function dim() { glow.classList.remove('lit') }
document.addEventListener('pointerleave', dim)
document.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || motionQuery.matches) return
  const {clientX:x, clientY:y} = event
  if (event.target.closest('button,a,dialog,code')) dim()
  else glow.classList.add('lit')
  glow.style.transform = 'translate(' + (x + 13) + 'px,' + (y + 15) + 'px)'
  if (scrollY < innerHeight) {
    home.style.setProperty('--x', ((x / innerWidth - .5) * -16) + 'px')
    home.style.setProperty('--y', ((y / innerHeight - .5) * -10) + 'px')
  }
})
for (const item of all('.actions .button,.scene')) {
  item.addEventListener('pointermove', event => {
    if (motionQuery.matches || event.pointerType !== 'mouse') return
    const rect = item.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    item.style.setProperty('--mag-x', x * 9 + 'px')
    item.style.setProperty('--mag-y', y * 7 + 'px')
    item.style.setProperty('--tilt-x', x * 4 + 'deg')
    item.style.setProperty('--tilt-y', y * -4 + 'deg')
  })
  item.onpointerleave = () => {
    for (const prop of ['--mag-x','--mag-y','--tilt-x','--tilt-y']) item.style.removeProperty(prop)
  }
}
