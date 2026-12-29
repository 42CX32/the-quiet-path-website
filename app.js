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
  failed: 'Image unavailable', view: 'Enlarge',
  trail: 'A traveler on a forest path in shafts of golden light',
  station: 'A lone traveler under a lamp at a mountain railway station',
  overlook: 'A hiker looking out over a lake at sunset',
  sill: 'A mug and an open book beside a rain-streaked window',
  glade: 'A wooden bridge over a sunlit woodland stream',
  lake: 'An empty bench at the water’s edge at dusk',
  rain: 'A streetlamp reflected on an empty road in the rain',
  hills: 'The sun rising over wildflowers and distant mountains',
  window: 'Afternoon light coming through an open window',
  forest: 'A narrow trail toward the distant valley',
  soundOff: 'Sound off', soundOn: 'Sound on', soundError: 'Audio unavailable',
  network: 'Network', address: 'Wallet address', copy: 'Copy address',
  tonWarning: 'Scan the QR code or copy the address. Send only TON on the TON network. Verify the address in your wallet first.',
  usdtWarning: 'Scan or copy the address. Send only USDT on TRON (TRC20). Check the address and network to avoid losing funds.',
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
  world: 'دنیای بازی', navFeatures: 'ویژگی‌ها', scrollDown: 'پایین برو', switcher: 'صحنه‌های آغازین',
  prevFrame: 'صحنهٔ قبلی', nextFrame: 'صحنهٔ بعدی', telegramLink: 'تلگرام',
  failed: 'تصویر در دسترس نیست', view: 'بزرگ‌نمایی',
  aboutTitle: 'دربارهٔ بازی', aboutLead: 'بعضی جاها شبیه خاطره‌اند.',
  aboutP: '«مسیر آرام» ماجرایی داستان‌محور با فضاسازی عمیق و هنر پیکسلی است. با ریتم خودت قدم بردار و به جزئیات کوچکی نگاه کن که از گذشتهٔ هر مکان می‌گویند.',
  aboutQ: 'در جایی که آشنا به نظر می‌رسد، تنهایی حس دیگری دارد. گاهی در دل سکوت، همین که ردپایی از دیگری ببینی کافی است تا کمتر احساس تنهایی کنی.',
  atmosphere: 'دنیای مسیر آرام', places: 'کاوش در مکان‌ها',
  lakeLead: 'جایی برای دو نفر.', lakeP: 'چوب دو سر نیمکت از نشستن آدم‌ها صاف شده. از اینجا می‌توانی محو شدن آخرین پرتوهای نور را روی دریاچه تماشا کنی.',
  gladeLead: 'آن سوی آب.', gladeP: 'کسی سال‌ها پیش اینجا پلی ساخته. خزه تقریباً تمام پلهٔ اول را پوشانده است.',
  rainLead: 'راه دورتر تا خانه.', rainP: 'خیابان خالی است. از میان باران هنوز روشنایی پنجرهٔ آشپزخانه‌ای به چشم می‌خورد.',
  lakeside: 'کنار دریاچه', bridge: 'پل جنگلی', street: 'خیابان خلوت',
  artTitle: 'تصویرسازی‌های بازی', galleryNote: 'این تصویرسازی‌ها حال‌وهوای «مسیر آرام» را به تصویر می‌کشند و نماهایی از خود بازی نیستند.',
  trail: 'مسافری در مسیر جنگلی زیر پرتوهای طلایی خورشید',
  station: 'مسافری تنها زیر چراغ ایستگاه قطار کوهستانی',
  overlook: 'رهگذری رو به دریاچه در غروب آفتاب',
  sill: 'یک فنجان و کتابی باز کنار پنجرهٔ باران‌خورده',
  glade: 'پلی چوبی روی جویباری در جنگل آفتابی',
  lake: 'نیمکتی خالی کنار دریاچه در گرگ‌ومیش', rain: 'بازتاب چراغ خیابان روی جادهٔ خلوت زیر باران',
  hills: 'طلوع خورشید بر فراز گل‌های وحشی و کوه‌های دوردست', window: 'روشنایی عصر از پنجره‌ای باز',
  forest: 'راهی باریک به سوی دره‌ای دوردست',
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
  tonWarning: 'رمزینه را اسکن یا نشانی را کپی کن. فقط تون را روی شبکهٔ TON بفرست. پیش از ارسال، نشانی را در کیف پولت بررسی کن.',
  usdtWarning: 'رمزینه را اسکن یا نشانی را کپی کن. تتر را فقط روی شبکهٔ ترون (TRC20) بفرست. برای جلوگیری از از دست رفتن دارایی، نشانی و شبکه را بررسی کن.',
  card: 'کارت بانکی ایران', transfer: 'این روش، انتقال دستی کارت‌به‌کارت است. پیش از واریز، نام صاحب کارت را در برنامهٔ بانکی خود بررسی کن.',
  holder: 'نام صاحب کارت', number: 'شمارهٔ کارت', copyCard: 'کپی شمارهٔ کارت',
  copied: 'نشانی کپی شد', cardCopied: 'شمارهٔ کارت کپی شد',
  copyError: 'کپی انجام نشد. شماره یا نشانی انتخاب‌شده را دستی کپی کن.',
  qrFailed: 'رمزینه در دسترس نیست. از نشانی استفاده کن.',
  creator: 'دربارهٔ سازنده', by: 'ARCKER',
  developerP: 'آرکر، سازندهٔ مستقل «مسیر آرام»، به هنر پیکسلی و داستان‌هایی دل بسته است که در دل مکان‌های معمولی پنهان‌اند.',
  telegram: 'آرکر در تلگرام', back: 'بازگشت به بالا'
}
function t(key) {
  return language === 'fa' ? fa[key] : en[key]
}

// Resolve paths relative to the site for GitHub project pages. Use the image CDN on Netlify.
const onNetlify = location.hostname.endsWith('.netlify.app')
const scenes = ['station', 'hills', 'sill', 'glade', 'overlook', 'rain', 'trail', 'lake']
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)')
function loadArt(img, name, width) {
  const path = './art/' + name + '.webp'
  img.hidden = false
  img.onerror = () => {
    if (img.getAttribute('src') !== path) {
      img.src = path
      return
    }
    img.onerror = null
    img.alt = t('failed')
    if (img.id === 'large') $('#image-error').hidden = false
  }
  img.src = onNetlify ? '/.netlify/images?url=/art/' + name + '.webp&w=' + width + '&fm=webp&q=92' : path
}
for (const img of all('[data-art]')) {
  loadArt(img, img.dataset.art, img.closest('.camera,.land-art') ? 2048 : 1200)
}

const number = n => n.toLocaleString(language, { minimumIntegerDigits: 2 })
const frames = all('.camera .frame')
let opening = 0
function frameLabel() {
  const frame = frames[opening].querySelector('img')
  $('#scene-status').textContent = t(frame.dataset.art || frame.dataset.slide)
  $('.meter span').textContent = number(opening + 1)
  $('.meter span:last-child').textContent = number(frames.length)
  $('.meter').style.setProperty('--progress', (opening + 1) / frames.length)
}
function changeOpening(delta) {
  opening = (opening + delta + frames.length) % frames.length
  const target = frames[opening]
  const img = target.querySelector('img')
  if (!img.hasAttribute('src')) loadArt(img, img.dataset.slide, 2048)
  const show = () => {
    if (target !== frames[opening]) return
    frames.forEach(frame => frame.classList.toggle('active', frame === target))
    frameLabel()
  }
  if (img.complete) show()
  else img.onload = show
}
$('.prev-frame').onclick = () => changeOpening(-1)
$('.next-frame').onclick = () => changeOpening(1)

function bindViews(buttons, views, stories = []) {
  function select(index) {
    buttons.forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(index === i))
      views[i].classList.toggle('active', index === i)
      if (stories[i]) stories[i].hidden = i !== index
    })
  }
  buttons.forEach((btn, index) => {
    btn.onclick = () => select(index)
    if (!stories.length) btn.onpointerenter = e => { if (e.pointerType === 'mouse') select(index) }
  })
  select(0)
}
bindViews(all('.places button'), all('.land-art .frame'), all('.stories > div'))
bindViews(all('#features li button'), all('.feature-view img'))

let current = 0
const fullImage = $('#large')
function renderScene(index, direction = 1) {
  current = (index + scenes.length) % scenes.length
  const name = scenes[current]
  $('#image-error').hidden = true
  $('#caption').textContent = t(name)
  $('#count').textContent = number(current + 1) + ' / ' + number(scenes.length) + ' · ' + t('artTitle')
  fullImage.alt = t(name)
  if (!motionQuery.matches) {
    const previous = fullImage.cloneNode()
    previous.removeAttribute('id')
    previous.removeAttribute('alt')
    previous.setAttribute('aria-hidden', 'true')
    if (fullImage.naturalWidth) {
      $('.slide').append(previous)
      previous.animate([{opacity:1},{opacity:0, transform:'scale(.98)'}], {duration:440}).onfinish = () => previous.remove()
    }
    fullImage.getAnimations().forEach(animation => animation.cancel())
    fullImage.animate([{opacity:0, transform:'translateX(' + (direction * 3) + '%) scale(1.04)'}, {opacity:1, transform:'none'}], {duration:540, easing:'ease-out'})
    $('#caption').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450})
  }
  loadArt(fullImage, name, 2048)
}
scenes.forEach((name, index) => {
  const item = document.createElement('button')
  item.className = 'scene reveal-art ' + name
  item.innerHTML = '<img loading="lazy" width="1340" height="745" alt=""><small></small><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/></svg>'
  item.querySelector('img').dataset.alt = name
  item.onclick = () => {
    viewer.showModal()
    renderScene(index)
  }
  $('#scenes').append(item)
  loadArt(item.querySelector('img'), name, 960)
})
$('.dismiss').onclick = () => viewer.close()
$('.previous').onclick = () => renderScene(current - 1, -1)
$('.next').onclick = () => renderScene(current + 1)
viewer.onclick = event => {
  if (event.target.matches('dialog, .stage')) viewer.close()
}
function move(physicalDirection) {
  renderScene(current + physicalDirection * (language === 'fa' ? -1 : 1), physicalDirection)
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
  $('[data-method=card]').hidden = false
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

window.addEventListener('resize', () => {
  if (innerWidth > 1060) setMenu(false)
  scrollState()
})

for (const node of all('[data-i]')) {
  en[node.dataset.i] = node.textContent
}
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
    button.setAttribute('aria-label', t('view') + ' · ' + t(scenes[index]))
    button.querySelector('small').textContent = number(index + 1)
  })
  frameLabel()
  for (const img of all('[data-alt]')) img.alt = t(img.dataset.alt)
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
