/*
  i18n.js — SEMUA teks situs ada di sini (Indonesia + Inggris). Edit teks di file ini saja.
  Dipakai oleh: app.js (merender halaman) dan index.html (atribut data-i18n).

  Susunan:
    SITE  = data yang sama untuk kedua bahasa (urutan, teknologi, tautan, tahun mulai).
    I18N  = teks per bahasa: I18N.id dan I18N.en harus punya kunci yang sama.

  Catatan: tidak ada data pribadi (HP, alamat, tanggal lahir, status keluarga) dan tidak ada
  alamat email di berkas ini. Email dirakit oleh app.js dari potongan.
*/

/* ------------------------------------------------------------------ */
/* Data netral bahasa                                                  */
/* ------------------------------------------------------------------ */
window.SITE = {
  // Tahun mulai berkarier; dipakai menghitung "20+ tahun".
  careerStart: 2005,
  // Jumlah platform agritech klien Australia (menurut CV: GrapeWeb, FodderSafe, Digital Agri).
  agritechPlatforms: 3,

  // Berkas CV (PDF tanpa data pribadi). Path relatif agar jalan di file:// dan hosting statis.
  cv: {
    id: 'cv/Muh-Sinantrya-Widyanto-CV-ID.pdf',
    en: 'cv/Muh-Sinantrya-Widyanto-CV-EN.pdf',
  },

  // Proyek unggulan: urutan tampil + teknologi + tautan live (hanya yang terbukti hidup).
  featured: [
    {
      id: 'grapeweb',
      tech: ['Laravel', 'Node.js', 'MongoDB', 'MySQL', 'REST API'],
      links: [],
    },
    {
      id: 'foddersafe',
      tech: ['TypeScript', 'Node.js', 'REST API'],
      links: [],
    },
    {
      id: 'websites',
      tech: ['WordPress', 'Elementor', 'jQuery', 'PHP'],
      links: [
        { href: 'https://www.digitalagri.com.au/', label: 'digitalagri.com.au' },
        { href: 'https://grapeweb.au/', label: 'grapeweb.au' },
      ],
    },
    {
      id: 'accsys',
      tech: ['CodeIgniter', 'PHP', 'SQL Server'],
      links: [],
    },
    {
      id: 'lms',
      tech: ['Laravel', 'Node.js', 'Vue.js'],
      links: [],
    },
    {
      id: 'woodone',
      tech: ['ASP.NET', 'C#.NET', 'Laravel', 'SQL Server'],
      links: [],
    },
    {
      id: 'cyberquote',
      tech: ['WordPress', 'Elementor', 'Ubuntu'],
      // poems.com.hk tidak lagi sama (apex tidak ter-resolve), cyberquote.com/sg pindah domain:
      // sesuai brief, ditampilkan tanpa tautan.
      links: [],
    },
  ],

  // Proyek klien (kartu kecil). link hanya bila situs terbukti hidup dan sesuai.
  clients: [
    { id: 'gms', year: 2024, tech: ['WordPress', 'Elementor'], link: 'https://www.grahamegahsuksesindo.com/' },
    { id: 'devindo', year: 2023, tech: ['WordPress', 'Elementor'], link: null },
    { id: 'mpm', year: 2019, tech: ['CodeIgniter', 'PHP', 'MySQL'], link: null },
    { id: 'mitrabumi', year: 2017, tech: ['CodeIgniter', 'PHP', 'MySQL'], link: null },
    { id: 'kingsland', year: 2016, tech: ['CodeIgniter', 'PHP', 'MySQL'], link: null },
    { id: 'gresik', year: 2014, tech: ['CodeIgniter', 'PHP', 'MySQL'], link: null },
  ],

  // Urutan timeline (terbaru ke terlama). Satu id = satu perusahaan.
  timeline: [
    'sda', 'eduplus', 'woodone', 'cyberquote', 'danaprospera', 'wangta',
    'smartfren', 'akr', 'wtc', 'infomedia', 'graha',
  ],

  // Kelompok keahlian; chip "hot" = disorot.
  skills: [
    { id: 'ai', items: ['Claude Code', 'Orca agents', 'MCP', 'Agent skills', 'Human-in-the-loop'], hot: 3 },
    { id: 'backend', items: ['PHP', 'Laravel 13', 'Node.js', 'TypeScript', 'REST API', 'CodeIgniter', 'C# / VB.NET'], hot: 2 },
    { id: 'data', items: ['MySQL', 'SQL Server', 'MongoDB', 'BigQuery'], hot: 0 },
    { id: 'cloud', items: ['Google Cloud', 'Cloud Run', 'Secret Manager', 'Pub/Sub', 'Cloud Tasks', 'Cloud Build', 'Linux', 'VMware', 'Git Flow'], hot: 1 },
    { id: 'web', items: ['Tailwind CSS', 'WordPress', 'Elementor', 'React Native', 'Twilio', 'SendGrid'], hot: 0 },
    { id: 'tools', items: ['Jira', 'Bitbucket', 'Trello', 'PHPStan', 'Hoppscotch', 'VS Code'], hot: 0 },
  ],

  // Pelatihan (judul sama di kedua bahasa; sumber CV).
  training: [
    { title: 'Cloud Computing with AWS', org: 'Dicoding Indonesia', year: 2021 },
    { title: 'Big Data Fundamentals', org: 'PT Rekhatama', year: 2020 },
    { title: 'Utilization for Online Learning', org: 'Mata Garuda', year: 2020 },
    { title: 'ISO 27001:2013 IT Security', org: 'PT Inixindo Surabaya', year: 2019 },
    { title: 'Android Programming, Qlik Sense BI', org: 'Flashcom Surabaya', year: 2018 },
  ],
}

/* ------------------------------------------------------------------ */
/* Teks per bahasa                                                     */
/* ------------------------------------------------------------------ */
window.I18N = {
  /* ============================ INDONESIA ============================ */
  id: {
    htmlLang: 'id',
    meta: {
      title: 'Muh. Sinantrya Widyanto — Senior Software Development',
      description:
        'Portofolio Muh. Sinantrya Widyanto, Senior Software Development dengan pengalaman 20+ tahun: platform agritech untuk klien Australia, tim agen AI, dan sistem ERP.',
      ogTitle: 'Muh. Sinantrya Widyanto — Senior Software Development',
      ogDescription:
        'Pernah membangun dan mengoperasikan tiga platform agritech untuk klien Australia, dan menjalankan tim agen AI yang mengubah kebutuhan bisnis menjadi kode.',
      ogLocale: 'id_ID',
    },
    ui: {
      skip: 'Lewati ke konten utama',
      menu: 'Menu',
      langLabel: 'Pilih bahasa',
      liveLink: 'Buka situs',
      noLink: 'Situs tidak lagi tersedia atau berubah alamat',
      roleLabel: 'Peran',
      techLabel: 'Teknologi',
      footer: 'Dibuat dengan HTML, CSS, dan JavaScript biasa.',
      noscript: 'Situs ini membutuhkan JavaScript untuk menampilkan konten.',
    },
    nav: {
      about: 'Tentang',
      ai: 'Tim agen AI',
      projects: 'Proyek',
      experience: 'Pengalaman',
      skills: 'Keahlian',
      contact: 'Kontak',
    },
    hero: {
      eyebrow: 'Portofolio',
      name: 'Muh. Sinantrya Widyanto',
      role: 'Senior Software Development',
      summary:
        'Pernah membangun dan mengoperasikan tiga platform agritech untuk klien Australia, dan menjalankan tim agen AI yang mengubah kebutuhan bisnis menjadi kode.',
      ctaProjects: 'Lihat proyek',
      ctaContact: 'Hubungi',
      ctaCv: 'Unduh CV',
      cvOptionsLabel: 'Pilih bahasa CV',
      cvId: 'CV Bahasa Indonesia (PDF)',
      cvEn: 'CV Bahasa Inggris (PDF)',
    },
    stats: {
      years: 'tahun pengalaman, sejak 2005',
      companies: 'perusahaan tempat berkarya',
      platforms: 'platform agritech untuk klien Australia',
      clients: 'proyek klien mandiri',
    },
    ai: {
      title: 'Tim agen AI',
      intro:
        'Tim agen AI di Orca dan Claude Code mengubah kebutuhan bisnis menjadi kode, dengan manusia memegang dua keputusan penting.',
      flowLabel: 'Alur kerja tim agen AI',
      steps: [
        { t: 'Permintaan', d: 'kebutuhan bisnis', human: false },
        { t: 'Agen BA', d: 'brief + task Jira', human: false },
        { t: 'Saya', d: 'setujui brief', human: true },
        { t: 'Agen TL', d: 'bagi pekerjaan', human: false },
        { t: 'BE · FE · DBA', d: 'agen membangun', human: false },
        { t: 'Saya', d: 'review + commit', human: true },
      ],
      points: [
        {
          t: 'Tim di Orca dan Claude Code',
          d: 'Setiap agen punya file peran, izin folder, dan memori jangka panjang sendiri.',
        },
        {
          t: 'Manusia tetap memutuskan',
          d: 'Agen tidak bisa commit, push, atau mengubah data production. Tidak ada yang dibangun sebelum brief disetujui.',
        },
        {
          t: 'Skill dan tool khusus',
          d: 'Skill agen ditulis sendiri dan tool dihubungkan lewat MCP, termasuk Hoppscotch untuk tes API dan DevCatz untuk situs lokal.',
        },
      ],
    },
    featured: {
      title: 'Proyek unggulan',
      intro: 'Sistem yang pernah saya kembangkan dan pelihara, dari platform agritech sampai migrasi ERP.',
      items: {
        grapeweb: {
          title: 'GrapeWeb',
          role: 'Pengembang dan pemelihara, PT Strategi Digital Agro',
          summary:
            'Portal vineyard, winery, admin, dan accounts (Laravel), API winery dan mitra, serta engine Node.js untuk kalkulasi, resistensi, pesan, dan pertukaran data winery.',
        },
        foddersafe: {
          title: 'FodderSafe',
          role: 'Pengembang, PT Strategi Digital Agro',
          summary:
            'Aplikasi exporter, grower, admin, dan accounts beserta API exporter, dibangun dengan TypeScript.',
        },
        websites: {
          title: 'digitalagri.com.au dan grapeweb.au',
          role: 'Pembuat situs dan subdomain klien',
          summary:
            'Situs company profile dan situs produk dengan WordPress. Subdomain klien mendukung login otomatis lewat API login.',
        },
        accsys: {
          title: 'ERP Accsys: desktop ke web',
          role: 'IT Software Supervisor, PT Wangta Agung (Ardiles)',
          summary:
            'Membangun ulang ERP Accsys dari aplikasi desktop menjadi aplikasi web dengan CodeIgniter, lalu memimpin migrasi berikutnya ke SAP.',
        },
        lms: {
          title: 'LMS STAI Al-Fithrah',
          role: 'Pemimpin pengembangan, Danaprospera',
          summary:
            'Sistem pembelajaran daring untuk STAI Al-Fithrah dengan Laravel, Node.js, dan Vue.js.',
        },
        woodone: {
          title: 'Integrasi ERP Woodone',
          role: 'IT Assistant Manager (Ad Interim IT Manager), PT Woodone Integra Indonesia',
          summary:
            'Memimpin integrasi ERP antar-sistem ASP.NET, C#.NET, dan Laravel di SQL Server, ditambah HRIS dan tes psikometri online.',
        },
        cyberquote: {
          title: 'Situs Cyberquote (poems.com.hk, cyberquote.com/sg)',
          role: 'Senior Web Programmer, PT Cyberquote Indonesia',
          summary:
            'Mengelola proyek Hong Kong: membangun ulang poems.com.hk, situs PCM, dan cyberquote.com/sg di WordPress.',
        },
      },
    },
    clients: {
      title: 'Proyek klien',
      intro: 'Sistem dan situs untuk klien di luar pekerjaan utama.',
      items: {
        gms: { name: 'Graha Megah Suksesindo', kind: 'Website perusahaan' },
        devindo: { name: 'Devindo Realti', kind: 'Website perusahaan' },
        mpm: { name: 'PT Multi Pilar Mandiri', kind: 'Absensi mobile dan penggajian' },
        mitrabumi: { name: 'Mitrabumi Sejahtera', kind: 'Sistem akuntansi' },
        kingsland: { name: 'Kingsland Surabaya', kind: 'Sistem cicilan apartemen' },
        gresik: { name: 'Gresik Orthodontic', kind: 'Sistem antrean pasien' },
      },
    },
    experience: {
      title: 'Pengalaman kerja',
      intro: 'Perjalanan dari 2005 sampai sekarang.',
      items: {
        sda: {
          role: 'Senior Software Development',
          org: 'PT Strategi Digital Agro, Surabaya',
          note: 'remote untuk Digital Agri, Australia',
          period: '2023 – 2026',
          bullets: [
            'Menjalankan tim agen AI di Orca dan Claude Code, dengan persetujuan brief dan review sebelum commit.',
            'Mengembangkan dan memelihara platform GrapeWeb dan FodderSafe (Laravel, Node.js, TypeScript).',
            'Membangun API backend dengan Laravel, MongoDB, dan MySQL serta sistem administrasi internal (Laravel, Tailwind CSS, MySQL).',
            'Mengintegrasikan Twilio untuk SMS dan WhatsApp, serta SendGrid untuk email.',
            'Mengelola Google Cloud (IAM, VM, Cloud Run, Cloud SQL, Cloud Build, CI/CD); kualitas kode dengan PHPStan, rilis dengan Git Flow.',
          ],
        },
        eduplus: {
          role: 'Head of IT / Software Engineer',
          org: 'PT Eduplus International, Surabaya',
          period: '2022 – 2023',
          bullets: [
            'Memelihara eduplus.co.id (Laravel, MySQL) beserta server CentOS dan sertifikat SSL.',
            'Membangun widget fxblue.com, scraper Python, halaman referral WordPress, dan laporan bisnis MySQL.',
          ],
        },
        woodone: {
          role: 'IT Assistant Manager (Ad Interim IT Manager)',
          org: 'PT Woodone Integra Indonesia, Krian',
          period: '2022',
          bullets: [
            'Memimpin integrasi ERP antar-sistem ASP.NET, C#.NET, dan Laravel di SQL Server.',
            'Membangun HRIS, tes psikometri online, dan toko online perusahaan.',
            'Mengelola server VMware, jaringan MikroTik, dan CCTV, termasuk sistem kawasan berikat bea cukai.',
            'Menyusun laporan KPI bulanan untuk GM Finance dan IT.',
          ],
        },
        cyberquote: {
          role: 'Senior Web Programmer',
          org: 'PT Cyberquote Indonesia, Surabaya',
          period: '2021 – 2022',
          bullets: [
            'Mengelola proyek Hong Kong: membangun ulang poems.com.hk, situs PCM, dan cyberquote.com/sg di WordPress.',
          ],
        },
        danaprospera: {
          role: 'Head of IT DevOps',
          org: 'Danaprospera, Surabaya',
          period: '2019 – 2021',
          bullets: [
            'Mengelola tim, prosedur, dan anggaran TI. Membangun danaprospera.id (Laravel) dan laporan SQL untuk direksi.',
            'Memimpin pembuatan LMS untuk STAI Al-Fithrah (Laravel, Node.js, Vue.js) dan sistem CodeIgniter untuk Bonjurfarm.',
          ],
        },
        wangta: {
          role: 'IT Software Supervisor',
          org: 'PT Wangta Agung (Ardiles), Surabaya',
          period: '2016 – 2019',
          bullets: [
            'Membangun ulang ERP Accsys dari aplikasi desktop menjadi aplikasi web dengan CodeIgniter, dan memeliharanya.',
            'Memimpin migrasi berikutnya dari Accsys ke SAP.',
            'Membangun laporan BI penjualan dan laporan pendapatan otomatis yang dikirim ke Slack (PHP, SQL Server).',
          ],
        },
        smartfren: {
          role: 'IT Supervisor, Area Jawa Timur 3',
          org: 'PT Smartfren Tbk',
          period: '2015 – 2016',
          bullets: [
            'Bertanggung jawab atas sistem operasional gerai dan manajemen aset TI di area Jember, Bali, dan Lombok.',
            'Membuat sistem permintaan dan aset TI (PHP, CodeIgniter, MySQL) serta laporan bulanan untuk kantor pusat.',
          ],
        },
        akr: {
          role: 'IT Supervisor',
          org: 'PT AKR Surabaya Land Corporindo',
          period: '2014 – 2015',
          bullets: [
            'Membangun ERP apartemen: inventori, anggaran, pembelian, dan penjualan apartemen (PHP, CodeIgniter, MySQL).',
            'Mengelola aset TI, anggaran departemen, serta Wi-Fi, PABX, MikroTik, dan CCTV.',
          ],
        },
        wtc: {
          role: 'EDP Staff',
          org: 'PT Puri Pariwara (WTC Surabaya)',
          period: '2011 – 2014',
          bullets: [
            'Mengembangkan dan memelihara sistem smart parking (VB6, PHP, MySQL) dan Building Management System (Oracle Builder).',
            'Membangun ERP inventori, anggaran, dan pembelian (PHP, MySQL).',
            'Penanggung jawab proyek @wifi.id bersama Telkom.',
          ],
        },
        infomedia: {
          role: 'Infratel Staff',
          org: 'PT Infomedia Nusantara',
          period: '2006 – 2011',
          bullets: [
            'Menangani call center Telkomsel, Telkom, BAF, Bank Jatim, TAM, Citylink, dan BNI 46, termasuk backup dan rekaman suara.',
            'Membangun SMS gateway (Gammu, PHP, MySQL), laporan AVAYA CMS (PHP, Informix), dan portal web Mediasel (Joomla).',
          ],
        },
        graha: {
          role: 'Application Developer',
          org: 'PT Graha Informatika Nusantara, Jakarta',
          period: '2005 – 2006',
          bullets: [
            'Mengembangkan MONALISA, web monitoring dan analisis untuk Telkomsel.',
            'Membangun aplikasi layanan untuk PT Telkom dan memasang Telkom Memo Surabaya.',
          ],
        },
      },
    },
    skills: {
      title: 'Keahlian',
      groups: {
        ai: 'Rekayasa AI',
        backend: 'Backend',
        data: 'Data',
        cloud: 'Cloud & DevOps',
        web: 'Web & messaging',
        tools: 'Perangkat',
      },
    },
    education: {
      title: 'Pendidikan dan pelatihan',
      degree: 'S.Kom, Teknik Informatika',
      school: 'Institut Teknologi Sepuluh Nopember (ITS), Surabaya',
      period: '2000 – 2005',
      educationLabel: 'Pendidikan',
      trainingLabel: 'Pelatihan',
      languagesLabel: 'Bahasa',
      languages: ['Indonesia', 'Inggris'],
    },
    contact: {
      title: 'Kontak',
      intro: 'Punya proyek atau ingin berdiskusi? Kirim email.',
      button: 'Kirim email',
      subject: 'Halo dari portofolio',
    },
  },

  /* ============================== INGGRIS ============================= */
  en: {
    htmlLang: 'en',
    meta: {
      title: 'Muh. Sinantrya Widyanto — Senior Software Developer',
      description:
        'Portfolio of Muh. Sinantrya Widyanto, Senior Software Developer with 20+ years of experience: agritech platforms for Australian clients, an AI agent team, and ERP systems.',
      ogTitle: 'Muh. Sinantrya Widyanto — Senior Software Developer',
      ogDescription:
        'Built and ran three agritech platforms for Australian clients, and runs a team of AI agents that turns business requirements into code.',
      ogLocale: 'en_US',
    },
    ui: {
      skip: 'Skip to main content',
      menu: 'Menu',
      langLabel: 'Choose language',
      liveLink: 'Visit site',
      noLink: 'Site is no longer available or has moved',
      roleLabel: 'Role',
      techLabel: 'Technology',
      footer: 'Built with plain HTML, CSS and JavaScript.',
      noscript: 'This site needs JavaScript to show its content.',
    },
    nav: {
      about: 'About',
      ai: 'AI agent team',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Portfolio',
      name: 'Muh. Sinantrya Widyanto',
      role: 'Senior Software Developer',
      summary:
        'I built and ran three agritech platforms for Australian clients, and lead a team of AI agents that turns business requirements into code.',
      ctaProjects: 'View projects',
      ctaContact: 'Get in touch',
      ctaCv: 'Download CV',
      cvOptionsLabel: 'Choose CV language',
      cvId: 'CV in Indonesian (PDF)',
      cvEn: 'CV in English (PDF)',
    },
    stats: {
      years: 'years of experience, since 2005',
      companies: 'companies worked with',
      platforms: 'agritech platforms for Australian clients',
      clients: 'independent client projects',
    },
    ai: {
      title: 'AI agent team',
      intro:
        'A team of AI agents on Orca and Claude Code turns business requirements into code, while a human keeps the two decisions that matter.',
      flowLabel: 'AI agent team workflow',
      steps: [
        { t: 'Request', d: 'business need', human: false },
        { t: 'BA agent', d: 'brief + Jira tasks', human: false },
        { t: 'Me', d: 'approve brief', human: true },
        { t: 'TL agent', d: 'splits the work', human: false },
        { t: 'BE · FE · DBA', d: 'agents build', human: false },
        { t: 'Me', d: 'review + commit', human: true },
      ],
      points: [
        {
          t: 'A team on Orca and Claude Code',
          d: 'Each agent has its own role file, folder permissions and long-term memory.',
        },
        {
          t: 'Humans still decide',
          d: 'Agents cannot commit, push or change production data. Nothing is built until the brief is approved.',
        },
        {
          t: 'Custom skills and tools',
          d: 'Agent skills are written in-house and tools are connected through MCP, including Hoppscotch for API tests and DevCatz for local sites.',
        },
      ],
    },
    featured: {
      title: 'Featured projects',
      intro: 'Systems I developed and maintained, from agritech platforms to an ERP migration.',
      items: {
        grapeweb: {
          title: 'GrapeWeb',
          role: 'Developer and maintainer, PT Strategi Digital Agro',
          summary:
            'Vineyard, winery, admin and accounts portals (Laravel), the winery and partner APIs, and Node.js engines for calculation, resistance, messaging and winery data exchange.',
        },
        foddersafe: {
          title: 'FodderSafe',
          role: 'Developer, PT Strategi Digital Agro',
          summary:
            'Exporter, grower, admin and accounts applications plus the exporter API, built with TypeScript.',
        },
        websites: {
          title: 'digitalagri.com.au and grapeweb.au',
          role: 'Builder of the websites and client subdomains',
          summary:
            'Company profile and product websites in WordPress. Client subdomains support automatic login through a login API.',
        },
        accsys: {
          title: 'Accsys ERP: desktop to web',
          role: 'IT Software Supervisor, PT Wangta Agung (Ardiles)',
          summary:
            'Rebuilt the Accsys ERP from a desktop application into a web application with CodeIgniter, then led the later migration to SAP.',
        },
        lms: {
          title: 'LMS for STAI Al-Fithrah',
          role: 'Development lead, Danaprospera',
          summary:
            'An online learning system for STAI Al-Fithrah built with Laravel, Node.js and Vue.js.',
        },
        woodone: {
          title: 'Woodone ERP integration',
          role: 'IT Assistant Manager (Acting IT Manager), PT Woodone Integra Indonesia',
          summary:
            'Led ERP integration across ASP.NET, C#.NET and Laravel systems on SQL Server, plus an HRIS and an online psychometric test.',
        },
        cyberquote: {
          title: 'Cyberquote websites (poems.com.hk, cyberquote.com/sg)',
          role: 'Senior Web Programmer, PT Cyberquote Indonesia',
          summary:
            'Managed the Hong Kong project: rebuilt poems.com.hk, the PCM site and cyberquote.com/sg in WordPress.',
        },
      },
    },
    clients: {
      title: 'Client projects',
      intro: 'Systems and websites for clients outside my main job.',
      items: {
        gms: { name: 'Graha Megah Suksesindo', kind: 'Corporate website' },
        devindo: { name: 'Devindo Realti', kind: 'Corporate website' },
        mpm: { name: 'PT Multi Pilar Mandiri', kind: 'Mobile attendance and payroll' },
        mitrabumi: { name: 'Mitrabumi Sejahtera', kind: 'Accounting system' },
        kingsland: { name: 'Kingsland Surabaya', kind: 'Apartment instalment system' },
        gresik: { name: 'Gresik Orthodontic', kind: 'Patient queue system' },
      },
    },
    experience: {
      title: 'Experience',
      intro: 'The path from 2005 to today.',
      items: {
        sda: {
          role: 'Senior Software Developer',
          org: 'PT Strategi Digital Agro, Surabaya',
          note: 'remote for Digital Agri, Australia',
          period: '2023 – 2026',
          bullets: [
            'Run a team of AI agents on Orca and Claude Code, with brief approval and review before every commit.',
            'Developed and maintained the GrapeWeb and FodderSafe platforms (Laravel, Node.js, TypeScript).',
            'Built backend APIs with Laravel, MongoDB and MySQL, and the internal administration system (Laravel, Tailwind CSS, MySQL).',
            'Integrated Twilio for SMS and WhatsApp, and SendGrid for email.',
            'Ran Google Cloud (IAM, VMs, Cloud Run, Cloud SQL, Cloud Build, CI/CD); code quality with PHPStan, releases with Git Flow.',
          ],
        },
        eduplus: {
          role: 'Head of IT / Software Engineer',
          org: 'PT Eduplus International, Surabaya',
          period: '2022 – 2023',
          bullets: [
            'Maintained eduplus.co.id (Laravel, MySQL), its CentOS server and SSL certificates.',
            'Built an fxblue.com widget, a Python scraper, WordPress referral pages and MySQL business reports.',
          ],
        },
        woodone: {
          role: 'IT Assistant Manager (Acting IT Manager)',
          org: 'PT Woodone Integra Indonesia, Krian',
          period: '2022',
          bullets: [
            'Led ERP integration across ASP.NET, C#.NET and Laravel systems on SQL Server.',
            'Built the HRIS, an online psychometric test and the company online store.',
            'Ran VMware servers, MikroTik network and CCTV, including the customs bonded zone system.',
            'Wrote monthly KPI reports for the GM of Finance and IT.',
          ],
        },
        cyberquote: {
          role: 'Senior Web Programmer',
          org: 'PT Cyberquote Indonesia, Surabaya',
          period: '2021 – 2022',
          bullets: [
            'Managed the Hong Kong project: rebuilt poems.com.hk, the PCM site and cyberquote.com/sg in WordPress.',
          ],
        },
        danaprospera: {
          role: 'Head of IT DevOps',
          org: 'Danaprospera, Surabaya',
          period: '2019 – 2021',
          bullets: [
            'Managed the IT team, procedures and budget. Built danaprospera.id (Laravel) and board SQL reports.',
            'Led an LMS for STAI Al-Fithrah (Laravel, Node.js, Vue.js) and a CodeIgniter system for Bonjurfarm.',
          ],
        },
        wangta: {
          role: 'IT Software Supervisor',
          org: 'PT Wangta Agung (Ardiles), Surabaya',
          period: '2016 – 2019',
          bullets: [
            'Rebuilt the Accsys ERP from a desktop application into a web application with CodeIgniter, and maintained it.',
            'Led the later migration from Accsys to SAP.',
            'Built sales BI reports and an automatic revenue report posted to Slack (PHP, SQL Server).',
          ],
        },
        smartfren: {
          role: 'IT Supervisor, East Java Area 3',
          org: 'PT Smartfren Tbk',
          period: '2015 – 2016',
          bullets: [
            'Responsible for gallery operational systems and IT asset management across Jember, Bali and Lombok.',
            'Built an IT request and asset system (PHP, CodeIgniter, MySQL) and monthly reports for head office.',
          ],
        },
        akr: {
          role: 'IT Supervisor',
          org: 'PT AKR Surabaya Land Corporindo',
          period: '2014 – 2015',
          bullets: [
            'Built an apartment ERP: inventory, budget, purchasing and apartment sales (PHP, CodeIgniter, MySQL).',
            'Managed IT assets, the department budget, and Wi-Fi, PABX, MikroTik and CCTV.',
          ],
        },
        wtc: {
          role: 'EDP Staff',
          org: 'PT Puri Pariwara (WTC Surabaya)',
          period: '2011 – 2014',
          bullets: [
            'Developed and maintained a smart parking system (VB6, PHP, MySQL) and a Building Management System (Oracle Builder).',
            'Built an ERP for inventory, budget and purchasing (PHP, MySQL).',
            'Person in charge of the @wifi.id project with Telkom.',
          ],
        },
        infomedia: {
          role: 'Infratel Staff',
          org: 'PT Infomedia Nusantara',
          period: '2006 – 2011',
          bullets: [
            'Supported call centers for Telkomsel, Telkom, BAF, Bank Jatim, TAM, Citylink and BNI 46, including backups and voice recording.',
            'Built an SMS gateway (Gammu, PHP, MySQL), AVAYA CMS reports (PHP, Informix) and the Mediasel web portal (Joomla).',
          ],
        },
        graha: {
          role: 'Application Developer',
          org: 'PT Graha Informatika Nusantara, Jakarta',
          period: '2005 – 2006',
          bullets: [
            'Developed MONALISA, a web monitoring and analysis tool for Telkomsel.',
            'Built service applications for PT Telkom and installed Telkom Memo Surabaya.',
          ],
        },
      },
    },
    skills: {
      title: 'Skills',
      groups: {
        ai: 'AI engineering',
        backend: 'Backend',
        data: 'Data',
        cloud: 'Cloud & DevOps',
        web: 'Web & messaging',
        tools: 'Tools',
      },
    },
    education: {
      title: 'Education and training',
      degree: 'S.Kom, Informatics Engineering',
      school: 'Institut Teknologi Sepuluh Nopember (ITS), Surabaya',
      period: '2000 – 2005',
      educationLabel: 'Education',
      trainingLabel: 'Training',
      languagesLabel: 'Languages',
      languages: ['Indonesian', 'English'],
    },
    contact: {
      title: 'Contact',
      intro: 'Have a project or want to talk? Send an email.',
      button: 'Send email',
      subject: 'Hello from your portfolio',
    },
  },
}
