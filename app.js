'use strict'

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const root = document.documentElement
const header = $('#header')
const menu = $('.menu')
const languages = all('[data-lang]')
const viewer = $('#viewer')
const feedback = $('#feedback')
const siteName = 'The Quiet Path'
const siteDescription = $('meta[name="description"]').content
const pageTitle = document.title
let language = 'en'

// English copy lives in the document. Keep both versions in memory for instant switching.
const en = {
  placeholder: 'Placeholder artwork', failed: 'Image unavailable', view: 'Enlarge',
  lake: 'A lakeside bench at dusk', rain: 'A streetlight in the rain',
  hills: 'First light over the hills', window: 'An open window in the afternoon',
  soundOff: 'Sound off', soundOn: 'Sound on', soundError: 'Audio unavailable',
  network: 'Network', address: 'Wallet address', copy: 'Copy address',
  tonWarning: 'Send TON only on the TON network. Select TON in your wallet before sending.',
  usdtWarning: 'Send USDT only on TRON (TRC20). Select TRC20 in your wallet. Using an incompatible network may result in lost funds.',
  copied: 'Address copied', cardCopied: 'Card number copied',
  copyError: 'Copy failed. Select and copy the highlighted number or address manually.',
  qrFailed: 'QR unavailable. Use the address instead.'
}
const fa = {
  skip: 'رفتن به محتوای اصلی', navigation: 'پیمایش اصلی', menu: 'فهرست', language: 'زبان',
  home: 'خانه', about: 'دربارهٔ بازی', gallery: 'نگارخانه', support: 'حمایت', developer: 'سازنده',
  tag1: 'گاهی آرام‌ترین مسیرها،', tag2: 'عمیق‌ترین خاطرات را در خود پنهان کرده‌اند.',
  explore: 'آشنایی با بازی', donate: 'حمایت از سازنده', scroll: 'رفتن به معرفی بازی',
  soundOff: 'صدا خاموش', soundOn: 'صدا روشن', soundError: 'پخش صدا ممکن نیست',
  placeholder: 'تصویر جایگزین', failed: 'تصویر در دسترس نیست', view: 'بزرگ‌نمایی',
  aboutTitle: 'دربارهٔ بازی', aboutLead: 'بعضی جاها شبیه خاطره‌اند.',
  aboutP: '«مسیر آرام» ماجرایی داستان‌محور با فضاسازی عمیق و هنر پیکسلی است. با ریتم خودت قدم بردار و به جزئیات کوچکی نگاه کن که از گذشتهٔ هر مکان می‌گویند.',
  aboutQ: 'در جایی که آشنا به نظر می‌رسد، تنهایی حس دیگری دارد. گاهی در دل سکوت، همین که ردپایی از دیگری ببینی کافی است تا کمتر احساس تنهایی کنی.',
  atmosphere: 'حال‌وهوای بازی', atmosphereLead: 'آخرین روشنایی روز.\nسکوت پس از باران.',
  atmosphereP: 'کمی بیشتر بمان. به نوری نگاه کن که روی لبه‌ای نشسته است، به رنگی آشنا که روزهای ازیادرفته را به خاطرت می‌آورد.',
  screenshots: 'تصاویر بازی', galleryNote: 'تصاویر رسمی بازی به‌زودی منتشر می‌شوند. این تصویرسازی‌ها موقتی‌اند و محیط واقعی بازی را نشان نمی‌دهند.',
  lake: 'نیمکتی کنار دریاچه در گرگ‌ومیش', rain: 'چراغ خیابان زیر باران',
  hills: 'نخستین روشنایی بر فراز تپه‌ها', window: 'پنجره‌ای باز در روشنایی عصر',
  close: 'بستن', previous: 'تصویر پیشین', next: 'تصویر بعدی',
  features: 'ویژگی‌های بازی', featureLead: 'فرصتی برای پرسه زدن.',
  pace: 'گشت‌وگذار بی‌شتاب', paceP: 'مسیرت را عوض کن، کمی بایست یا برگرد. بگذار کنجکاوی‌ات راه را نشان دهد.',
  pixels: 'هنر پیکسلی با قاب‌بندی سینمایی', pixelsP: 'نگاهت را به دوردست ببر و به سایه‌های محو و لایه‌های نور دقت کن.',
  story: 'روایتی در دل محیط', storyP: 'در جزئیات ساده‌ای که آدم‌ها از خود به جا می‌گذارند، نشانه‌هایی از پیوند میانشان پیدا کن.',
  enjoyed: 'از این سفر لذت بردی؟',
  supportA: 'اگر THE QUIET PATH برایت معنایی داشت، می‌توانی با حمایت مالی از توسعه مستقل آن پشتیبانی کنی.',
  supportB: 'هر حمایتی، حتی کوچک، به ادامه این مسیر کمک می‌کند.',
  supportC: 'ممنون که بخشی از این مسیر هستی.', optional: 'حمایت مالی همیشه اختیاری است.',
  methods: 'روش‌های حمایت', network: 'شبکه', address: 'نشانی کیف پول', copy: 'کپی نشانی',
  tonWarning: 'برای ارسال تون فقط شبکهٔ TON را در کیف پول خود انتخاب کن.',
  usdtWarning: 'برای ارسال تتر فقط شبکهٔ ترون (TRC20) را انتخاب کن. ارسال تتر از طریق شبکه‌ای ناسازگار ممکن است باعث از دست رفتن دارایی‌ات شود.',
  card: 'کارت بانکی ایران', transfer: '', pending: 'تا زمانی که سازنده مشخصات کارت را اعلام کند، امکان کارت‌به‌کارت وجود ندارد.',
  holder: 'نام صاحب کارت', number: 'شمارهٔ کارت', copyCard: 'کپی شمارهٔ کارت',
  copied: 'نشانی کپی شد', cardCopied: 'شمارهٔ کارت کپی شد',
  copyError: 'کپی انجام نشد. شماره یا نشانی انتخاب‌شده را دستی کپی کن.',
  qrFailed: 'رمزینه در دسترس نیست. از نشانی استفاده کن.',
  creator: 'دربارهٔ سازنده', by: 'ساخته‌شده با عشق و به‌صورت مستقل توسط ARCKER.',
  developerP: 'آرکر، سازندهٔ مستقل «مسیر آرام»، به هنر پیکسلی و داستان‌هایی دل بسته است که در دل مکان‌های معمولی پنهان‌اند.',
  telegram: 'آرکر در تلگرام', back: 'بازگشت به بالا'
}
function t(key) {
  return language === 'fa' ? fa[key] : en[key]
}

// Resolve paths relative to the site for GitHub project pages. Use the image CDN on Netlify.
const onNetlify = location.hostname.endsWith('.netlify.app')
const scenes = ['lake', 'rain', 'window', 'hills']
function loadArt(img, name, width) {
  const path = 'art/' + name + '.webp'
  img.hidden = false
  img.onerror = () => {
    if (img.getAttribute('src') !== path) {
      img.src = path
      return
    }
    img.hidden = true
    if (img.id === 'large') $('#image-error').hidden = false
    else if (img.closest('button')) {
      const label = img.closest('button').querySelector('small')
      label.dataset.i = 'failed'
      label.textContent = t('failed')
    }
  }
  img.src = onNetlify ? '/.netlify/images?url=/' + path + '&w=' + width + '&fm=webp&q=92' : path
}
for (const img of all('[data-art]')) {
  const width = img.dataset.art === 'forest' ? (innerWidth < 600 ? 1440 : 2200) : 1340
  loadArt(img, img.dataset.art, width)
}

let current = 0
const fullImage = $('#large')
function renderScene(index) {
  current = (index + scenes.length) % scenes.length
  const name = scenes[current]
  const format = new Intl.NumberFormat(language)
  $('#image-error').hidden = true
  $('#caption').textContent = t(name) + ' · ' + t('placeholder')
  $('#count').textContent = format.format(current + 1) + ' / ' + format.format(scenes.length)
  fullImage.alt = t(name)
  loadArt(fullImage, name, 1340)
  fullImage.getAnimations().forEach(animation => animation.cancel())
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    fullImage.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 280 })
  }
}
scenes.forEach((name, index) => {
  const item = document.createElement('button')
  item.className = 'scene'
  item.innerHTML = '<img loading="lazy" width="1340" height="745" alt=""><small class="art-label" data-i="placeholder">Placeholder artwork</small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/></svg>'
  item.addEventListener('click', () => {
    viewer.showModal()
    renderScene(index)
  })
  $('#scenes').append(item)
  loadArt(item.querySelector('img'), name, 800)
})
$('.dismiss').onclick = () => viewer.close()
$('.previous').onclick = () => renderScene(current - 1)
$('.next').onclick = () => renderScene(current + 1)
viewer.onclick = event => {
  if (event.target.matches('dialog, .stage')) viewer.close()
}
function move(physicalDirection) {
  renderScene(current + physicalDirection * (language === 'fa' ? -1 : 1))
}
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') move(-1)
  if (event.key === 'ArrowRight') move(1)
}
let startX
viewer.ontouchstart = event => {
  startX = event.touches.length === 1 ? event.touches[0].clientX : null
}
viewer.ontouchend = event => {
  if (startX == null) return
  const delta = startX - event.changedTouches[0].clientX
  if (Math.abs(delta) > 55) move(Math.sign(delta))
  startX = null
}

// Only display a single receiving method at a time, with its own QR and warning.
for (const wallet of wallets) {
  const panel = document.createElement('section')
  panel.id = wallet.id
  panel.hidden = wallet.id !== 'ton'
  panel.className = 'panel'
  panel.innerHTML = `
    <div class="wallet-intro">
      <img width="148" height="148" loading="lazy" alt="">
      <div>
        <h3 dir="ltr">${wallet.currency}</h3>
        <strong><span data-i="network">Network</span> · <bdi dir="ltr">${wallet.network}</bdi></strong>
        <p data-i="${wallet.id}Warning">${en[wallet.id + 'Warning']}</p>
      </div>
    </div>
    <p data-i="address">Wallet address</p>
    <code dir="ltr"></code>
    <button class="button primary copy"><svg aria-hidden="true" viewBox="0 0 24 24"><use href="#copy"/></svg><span data-i="copy">Copy address</span></button>`
  panel.querySelector('code').textContent = wallet.address
  const qr = panel.querySelector('img')
  qr.onerror = () => {
    const msg = document.createElement('small')
    msg.dataset.i = 'qrFailed'
    msg.textContent = t('qrFailed')
    qr.replaceWith(msg)
  }
  qr.src = 'qr/' + wallet.id + '.png'
  $('#wallets').append(panel)
}

const digits = bankCard.number.replace(/[ -]/g, '')
if (/^\d{16}$/.test(digits) && bankCard.holder.trim()) {
  $('#pending').hidden = true
  $('#holder').textContent = bankCard.holder
  $('#bank code').textContent = digits
  $('#bank').hidden = false
}
let copyVersion = 0
function resetCopy() {
  feedback.textContent = ''
  copyVersion++
}
all('[data-method]').forEach(button => {
  button.onclick = () => {
    resetCopy()
    all('[data-method]').forEach(choice => {
      const selected = button === choice
      choice.setAttribute('aria-pressed', String(selected))
      document.getElementById(choice.dataset.method).hidden = !selected
    })
  }
})
for (const button of all('.copy')) {
  button.onclick = async () => {
    resetCopy()
    const version = copyVersion
    const panel = button.closest('section')
    const code = panel.querySelector('code')
    if (!code.textContent) return
    let copied = false
    try {
      await navigator.clipboard.writeText(code.textContent)
      copied = true
    } catch {
      if (version !== copyVersion) return
      const range = document.createRange()
      range.selectNodeContents(code)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      try { copied = document.execCommand('copy') } catch { /* Leave it selected. */ }
      if (copied) selection.removeAllRanges()
    }
    if (version !== copyVersion) return
    feedback.textContent = t(copied ? (panel.id === 'card' ? 'cardCopied' : 'copied') : 'copyError')
    setTimeout(() => { if (version === copyVersion) resetCopy() }, 4500)
  }
}

// Quiet wind and sparse, fading notes. Audio starts only on a direct user gesture.
const sound = $('#sound')
let audio
function createSoundscape(context) {
  const wind = context.createBufferSource()
  wind.buffer = context.createBuffer(1, context.sampleRate * 6, context.sampleRate)
  const samples = wind.buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  const filter = context.createBiquadFilter()
  filter.frequency.value = 390
  const volume = context.createGain()
  volume.gain.value = 0.055
  const breeze = context.createOscillator()
  breeze.frequency.value = 0.11
  const depth = context.createGain()
  depth.gain.value = 135
  breeze.connect(depth).connect(filter.frequency)
  breeze.start()
  wind.loop = true
  wind.connect(filter).connect(volume).connect(context.destination)
  wind.start()
  const melody = [293.66, 440, 493.88, 369.99, 220, 329.63, 440, 246.94, 196, 293.66, 369.99, 329.63]
  let index = 0
  function playNote() {
    if (context.state !== 'running') return
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    const now = context.currentTime
    oscillator.frequency.value = melody[index++ % melody.length]
    envelope.gain.setValueAtTime(0, now)
    envelope.gain.linearRampToValueAtTime(.026, now + .65)
    envelope.gain.exponentialRampToValueAtTime(.0001, now + 6)
    oscillator.connect(envelope).connect(context.destination)
    oscillator.start(now)
    oscillator.stop(now + 6)
  }
  playNote()
  setInterval(playNote, 3100)
}
sound.onclick = async () => {
  try {
    if (!audio) {
      audio = new (window.AudioContext || window.webkitAudioContext)()
      await audio.resume()
      createSoundscape(audio)
    } else if (audio.state === 'running') await audio.suspend()
    else await audio.resume()
    const playing = audio.state === 'running'
    sound.setAttribute('aria-pressed', String(playing))
    $('#sound [data-i]').dataset.i = playing ? 'soundOn' : 'soundOff'
  } catch {
    $('#sound [data-i]').dataset.i = 'soundError'
  }
  const label = $('#sound [data-i]')
  label.textContent = t(label.dataset.i)
}

function setMenu(open) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.onclick = event => {
  const opening = !header.classList.contains('open')
  setMenu(opening)
  if (opening && event.detail === 0) $('nav a').focus()
}
document.addEventListener('click', event => {
  if (!event.target.closest('.menu')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false)
})
const navLinks = all('nav a')
function scrollState() {
  header.classList.toggle('scrolled', scrollY > 36)
  const end = scrollY + innerHeight >= root.scrollHeight - 3
  const active = end ? navLinks.at(-1) :
    navLinks.filter(link => $(link.hash).getBoundingClientRect().top <= innerHeight * .36).at(-1)
  for (const link of navLinks) {
    if (link === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', scrollState, { passive: true })
window.addEventListener('resize', () => {
  if (innerWidth > 900) setMenu(false)
  scrollState()
})

for (const node of all('[data-i]')) {
  en[node.dataset.i] = node.textContent
}
en.atmosphereLead = 'The last light of day.\nThe hush just after rain.'
for (const node of all('[data-label]')) en[node.dataset.label] = node.getAttribute('aria-label')

function setLanguage(value) {
  language = value === 'fa' ? 'fa' : 'en'
  const persian = language === 'fa'
  root.lang = language
  root.dir = persian ? 'rtl' : 'ltr'
  languages.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)))
  for (const node of all('[data-i]')) node.textContent = t(node.dataset.i)
  for (const node of all('[data-label]')) node.setAttribute('aria-label', t(node.dataset.label))
  all('.scene').forEach((button, index) => {
    button.setAttribute('aria-label', t('view') + ' · ' + t(scenes[index]) + ' · ' + t('placeholder'))
  })
  for (const wallet of wallets) {
    const qr = $('#' + wallet.id + ' img')
    if (qr) qr.alt = (persian ? 'رمزینهٔ نشانی ' : 'Address QR code · ') + wallet.currency + ' · ' + wallet.network
  }
  document.title = persian ? 'مسیر آرام — ماجراجویی داستانی پیکسلی اثر آرکر' : pageTitle
  const description = persian ? 'در مسیر آرام، ماجراجویی پیکسلی آرکر، همراه با خاطره‌ها قدم بزن و پیوند میان آدم‌ها را در لحظه‌های ساده پیدا کن.' : siteDescription
  $('meta[name="description"]').content = description
  $('meta[property="og:site_name"]').content = persian ? 'مسیر آرام' : siteName
  $('meta[property="og:title"]').content = document.title
  $('meta[property="og:description"]').content = description
  $('meta[property="og:locale"]').content = persian ? 'fa_IR' : 'en_US'
  $('meta[property="og:locale:alternate"]').content = persian ? 'en_US' : 'fa_IR'
  resetCopy()
  scrollState()
}
languages.forEach(button => {
  button.onclick = () => {
    const section = all('main > section').filter(item => item.getBoundingClientRect().top < innerHeight * .45).at(-1)
    const offset = section?.getBoundingClientRect().top
    setLanguage(button.dataset.lang)
    if (section) window.scrollBy({ top: section.getBoundingClientRect().top - offset, behavior: 'instant' })
    try { localStorage.setItem('quiet-path-language', language) } catch { /* Preference stays active on this page. */ }
  }
})
let preferred = 'en'
try { preferred = localStorage.getItem('quiet-path-language') } catch { /* Storage disabled. */ }
setLanguage(preferred)
