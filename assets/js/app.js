/*
  app.js — logika halaman portofolio.
  Dipakai oleh: index.html (dimuat setelah i18n.js).
  Alur:
    1. Tentukan bahasa (localStorage -> default Indonesia).
    2. render(lang): isi semua teks dari I18N[lang] dan data dari SITE.
    3. Tombol ID/EN memanggil setLanguage(): simpan pilihan lalu render ulang.
    4. Email dirakit dari potongan agar tidak tertulis polos di HTML maupun di berkas ini.
  Tanpa dependensi; skrip klasik supaya jalan juga lewat file://.
*/
;(function () {
  'use strict'

  var STORAGE_KEY = 'portfolio-lang'
  var SUPPORTED = ['id', 'en']
  var DEFAULT_LANG = 'id'

  var currentLang = DEFAULT_LANG

  /* ---------------------------------------------------------------- */
  /* Utilitas kecil                                                    */
  /* ---------------------------------------------------------------- */

  // Ambil nilai bersarang dari objek lewat jalur "a.b.c"; undefined bila tidak ada.
  function get(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc == null ? undefined : acc[key]
    }, obj)
  }

  // Buat elemen dengan kelas dan teks (textContent, jadi aman dari injeksi HTML).
  function el(tag, className, text) {
    var node = document.createElement(tag)
    if (className) node.className = className
    if (text != null) node.textContent = text
    return node
  }

  // Kosongkan isi elemen sebelum dirender ulang.
  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild)
  }

  // Baca/tulis localStorage dengan try/catch (bisa diblokir di mode privat).
  function readLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY)
      return SUPPORTED.indexOf(saved) >= 0 ? saved : DEFAULT_LANG
    } catch (e) {
      return DEFAULT_LANG
    }
  }
  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch (e) {
      /* abaikan: pilihan tetap berlaku selama halaman terbuka */
    }
  }

  /* ---------------------------------------------------------------- */
  /* Email: dirakit dari potongan                                      */
  /* ---------------------------------------------------------------- */

  // Potongan alamat; tidak pernah digabung menjadi satu string literal.
  var MAIL_LOCAL = ['ken', 'shinant']
  var MAIL_DOMAIN = ['gmail', 'com']

  // Gabungkan potongan saat dibutuhkan saja (saat halaman dirender).
  function buildMailto(subject) {
    var at = String.fromCharCode(64)
    var address = MAIL_LOCAL.join('.') + at + MAIL_DOMAIN.join('.')
    return 'mailto:' + address + '?subject=' + encodeURIComponent(subject)
  }

  /* ---------------------------------------------------------------- */
  /* Render per bagian                                                 */
  /* ---------------------------------------------------------------- */

  // Isi semua elemen ber-atribut data-i18n.
  function renderStatic(t) {
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var value = get(t, node.getAttribute('data-i18n'))
      if (typeof value === 'string') node.textContent = value
    })
    var noscript = document.querySelector('[data-noscript]')
    if (noscript) noscript.textContent = t.ui.noscript
  }

  // Meta: title, description, Open Graph, dan atribut lang pada <html>.
  function renderMeta(t) {
    document.documentElement.lang = t.htmlLang
    document.title = t.meta.title
    setMeta('name', 'description', t.meta.description)
    setMeta('property', 'og:title', t.meta.ogTitle)
    setMeta('property', 'og:description', t.meta.ogDescription)
    setMeta('property', 'og:locale', t.meta.ogLocale)
    // Locale alternatif = bahasa yang tidak aktif.
    var other = currentLang === 'id' ? window.I18N.en : window.I18N.id
    setMeta('property', 'og:locale:alternate', other.meta.ogLocale)
  }
  function setMeta(attr, key, content) {
    var node = document.querySelector('meta[' + attr + '="' + key + '"]')
    if (node) node.setAttribute('content', content)
  }

  // Angka singkat: tahun dihitung dari tahun mulai, sisanya dari panjang data.
  function renderStats(t) {
    var list = document.getElementById('stats')
    clear(list)
    var years = new Date().getFullYear() - window.SITE.careerStart
    // Dibulatkan ke puluhan ke bawah: 20+ sampai 29 tahun, 30+ setelahnya.
    var yearsLabel = Math.floor(years / 10) * 10 + '+'
    var items = [
      [yearsLabel, t.stats.years],
      [String(window.SITE.timeline.length), t.stats.companies],
      [String(window.SITE.agritechPlatforms), t.stats.platforms],
      [String(window.SITE.clients.length), t.stats.clients],
    ]
    items.forEach(function (pair) {
      var li = el('li', 'stat')
      li.appendChild(el('span', 'stat__n', pair[0]))
      li.appendChild(el('span', 'stat__l', pair[1]))
      list.appendChild(li)
    })
  }

  // Diagram alur tim agen AI + tiga poin penjelasan.
  function renderAI(t) {
    var flow = document.getElementById('flow')
    flow.setAttribute('aria-label', t.ai.flowLabel)
    clear(flow)
    t.ai.steps.forEach(function (step) {
      var li = el('li', 'flow__step' + (step.human ? ' flow__step--human' : ''))
      li.appendChild(el('b', null, step.t))
      li.appendChild(el('span', null, step.d))
      flow.appendChild(li)
    })

    var points = document.getElementById('points')
    clear(points)
    t.ai.points.forEach(function (p) {
      var li = el('li', 'point')
      li.appendChild(el('h3', null, p.t))
      li.appendChild(el('p', null, p.d))
      points.appendChild(li)
    })
  }

  // Deretan chip teknologi.
  function techList(items) {
    var ul = el('ul', 'chips')
    items.forEach(function (name) {
      ul.appendChild(el('li', 'chip', name))
    })
    return ul
  }

  // Proyek unggulan: judul, peran, teknologi, ringkasan, tautan live bila ada.
  function renderFeatured(t) {
    var wrap = document.getElementById('featured')
    clear(wrap)
    window.SITE.featured.forEach(function (project) {
      var text = t.featured.items[project.id]
      var card = el('article', 'card')
      card.appendChild(el('h3', 'card__title', text.title))
      var role = el('p', 'card__role')
      role.appendChild(el('span', 'sr-only', t.ui.roleLabel + ': '))
      role.appendChild(document.createTextNode(text.role))
      card.appendChild(role)
      card.appendChild(el('p', 'card__summary', text.summary))
      card.appendChild(techList(project.tech))

      // Tautan hanya untuk situs yang terbukti hidup (lihat SITE.featured).
      if (project.links.length) {
        var links = el('div', 'card__links')
        project.links.forEach(function (l) {
          var a = el('a', 'link', l.label)
          a.href = l.href
          a.target = '_blank'
          a.rel = 'noopener noreferrer'
          a.setAttribute('aria-label', t.ui.liveLink + ': ' + l.label)
          links.appendChild(a)
        })
        card.appendChild(links)
      }
      wrap.appendChild(card)
    })
  }

  // Proyek klien: kartu kecil; nama menjadi tautan bila situsnya hidup.
  function renderClients(t) {
    var wrap = document.getElementById('clients')
    clear(wrap)
    window.SITE.clients.forEach(function (client) {
      var text = t.clients.items[client.id]
      var card = el('article', 'card card--small')
      var title = el('h4', 'card__title')
      if (client.link) {
        var a = el('a', 'link', text.name)
        a.href = client.link
        a.target = '_blank'
        a.rel = 'noopener noreferrer'
        title.appendChild(a)
      } else {
        title.textContent = text.name
      }
      card.appendChild(title)
      card.appendChild(el('p', 'card__meta', text.kind + ' · ' + client.year))
      card.appendChild(techList(client.tech))
      wrap.appendChild(card)
    })
  }

  // Timeline lengkap 2005 sampai sekarang.
  function renderTimeline(t) {
    var list = document.getElementById('timeline')
    clear(list)
    window.SITE.timeline.forEach(function (id) {
      var item = t.experience.items[id]
      var li = el('li', 'tl')
      var head = el('div', 'tl__head')
      head.appendChild(el('h3', 'tl__role', item.role))
      head.appendChild(el('span', 'tl__period', item.period))
      li.appendChild(head)
      var org = el('p', 'tl__org', item.org)
      if (item.note) org.appendChild(el('span', null, ' · ' + item.note))
      li.appendChild(org)
      var ul = el('ul', 'tl__list')
      item.bullets.forEach(function (b) {
        ul.appendChild(el('li', null, b))
      })
      li.appendChild(ul)
      list.appendChild(li)
    })
  }

  // Kelompok keahlian; beberapa chip pertama disorot ("hot").
  function renderSkills(t) {
    var wrap = document.getElementById('skill-groups')
    clear(wrap)
    window.SITE.skills.forEach(function (group) {
      var box = el('div', 'skill')
      box.appendChild(el('h3', null, t.skills.groups[group.id]))
      var ul = el('ul', 'chips')
      group.items.forEach(function (name, i) {
        ul.appendChild(el('li', 'chip' + (i < group.hot ? ' chip--hot' : ''), name))
      })
      box.appendChild(ul)
      wrap.appendChild(box)
    })
  }

  // Pendidikan, 5 pelatihan, dan bahasa (hanya Indonesia dan Inggris).
  function renderEducation(t) {
    var wrap = document.getElementById('edu')
    clear(wrap)

    var edu = el('div', 'edu__col')
    edu.appendChild(el('h3', null, t.education.educationLabel))
    edu.appendChild(el('p', 'edu__main', t.education.degree))
    edu.appendChild(el('p', null, t.education.school))
    edu.appendChild(el('p', 'muted', t.education.period))
    wrap.appendChild(edu)

    var training = el('div', 'edu__col')
    training.appendChild(el('h3', null, t.education.trainingLabel))
    var ul = el('ul', 'edu__list')
    window.SITE.training.forEach(function (tr) {
      var li = el('li')
      li.appendChild(el('strong', null, tr.title))
      li.appendChild(el('span', 'muted', tr.org + ' · ' + tr.year))
      ul.appendChild(li)
    })
    training.appendChild(ul)
    wrap.appendChild(training)

    var langs = el('div', 'edu__col')
    langs.appendChild(el('h3', null, t.education.languagesLabel))
    var lul = el('ul', 'edu__list')
    t.education.languages.forEach(function (name) {
      lul.appendChild(el('li', null, name))
    })
    langs.appendChild(lul)
    wrap.appendChild(langs)
  }

  // Tautan mailto dan unduhan CV mengikuti bahasa.
  function renderLinks(t) {
    var mailto = buildMailto(t.contact.subject)
    document.querySelectorAll('[data-mail]').forEach(function (a) {
      a.setAttribute('href', mailto)
    })
    document.querySelectorAll('[data-cv]').forEach(function (a) {
      a.setAttribute('href', window.SITE.cv[a.getAttribute('data-cv')])
    })
  }

  // Tombol ID/EN: tandai yang aktif.
  function renderLangSwitch() {
    document.querySelectorAll('#lang-switch button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang))
    })
  }

  // Render seluruh halaman untuk bahasa tertentu.
  function render(lang) {
    currentLang = lang
    var t = window.I18N[lang]
    renderMeta(t)
    renderStatic(t)
    renderStats(t)
    renderAI(t)
    renderFeatured(t)
    renderClients(t)
    renderTimeline(t)
    renderSkills(t)
    renderEducation(t)
    renderLinks(t)
    renderLangSwitch()
  }

  // Ganti bahasa dan ingat pilihan.
  function setLanguage(lang) {
    if (SUPPORTED.indexOf(lang) < 0) return
    // Pilihan selalu disimpan, juga bila sama dengan bahasa aktif.
    saveLang(lang)
    if (lang !== currentLang) render(lang)
  }

  /* ---------------------------------------------------------------- */
  /* Interaksi: menu mobile, menu CV, tombol bahasa                    */
  /* ---------------------------------------------------------------- */

  function initMenus() {
    var menuBtn = document.getElementById('menu-btn')
    var nav = document.getElementById('nav')
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true'
      menuBtn.setAttribute('aria-expanded', String(!open))
      nav.classList.toggle('nav--open', !open)
    })
    // Menutup menu setelah memilih tautan.
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menuBtn.setAttribute('aria-expanded', 'false')
        nav.classList.remove('nav--open')
      }
    })

    var cvBtn = document.getElementById('cv-btn')
    var cvList = document.getElementById('cv-list')
    function closeCv() {
      cvBtn.setAttribute('aria-expanded', 'false')
      cvList.hidden = true
    }
    cvBtn.addEventListener('click', function () {
      var open = cvBtn.getAttribute('aria-expanded') === 'true'
      cvBtn.setAttribute('aria-expanded', String(!open))
      cvList.hidden = open
    })
    // Esc atau klik di luar menutup menu CV.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeCv()
    })
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.cv-menu')) closeCv()
    })

    document.getElementById('lang-switch').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lang]')
      if (btn) setLanguage(btn.getAttribute('data-lang'))
    })
  }

  /* ---------------------------------------------------------------- */
  /* Mulai                                                             */
  /* ---------------------------------------------------------------- */
  document.getElementById('year').textContent = String(new Date().getFullYear())
  initMenus()
  render(readLang())
})()
