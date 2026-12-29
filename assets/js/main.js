(function () {
  'use strict';

  var WA_NUMBER = '6282162009165';

  var I18N = {
    id: {
      title: "Jasa Pembuatan Website & Sistem Bisnis | Digicrati",
      desc: "Order tercecer atau data berantakan? Digicrati membuat website, sistem, dan otomasi untuk UMKM, lembaga kursus, dan perusahaan. Konsultasi via WhatsApp.",
      nav_solutions: "Solusi",
      hero_title: "Order tercecer, data berantakan? Kami bereskan.",
      hero_sub: "Digicrati membuat website, sistem, dan otomasi bisnis yang menyelesaikan masalah kerja harianmu. Mulai dari yang paling merepotkan.",
      cta_wa: "Ceritakan masalahmu",
      sol_title: "Masalah yang kami bantu selesaikan",
      p1_t: "Pesanan lewat chat, lalu ada yang terlewat",
      p1_d: "Pelanggan mengisi form order, pesanannya langsung masuk satu daftar. Tidak perlu disalin ulang.",
      p1_s: "Sistem pemesanan",
      p2_t: "Dicari di Google, tapi usahamu tidak muncul",
      p2_d: "Website yang cepat, rapi di ponsel, dengan struktur SEO yang benar supaya bisa ditemukan.",
      p2_s: "Pembuatan website dan SEO",
      p3_t: "Pendaftaran siswa masih dicatat manual",
      p3_d: "Calon siswa mendaftar dan mengikuti tes penempatan secara online, datanya langsung tersimpan.",
      p3_s: "Website lembaga kursus",
      p4_t: "Jam kerja habis untuk menyalin data dan membuat laporan",
      p4_d: "Pekerjaan yang berulang dijalankan otomatis, dan AI dipakai di bagian yang memang membantu.",
      p4_s: "Otomasi dan integrasi AI",
      p5_t: "Data tersebar di banyak file dan aplikasi",
      p5_d: "Satu dashboard yang mengumpulkan data, supaya keputusan tidak perlu menunggu rekap.",
      p5_s: "Web app dan dashboard custom",
      wrk_title: "Yang sudah kami bangun",
      wrk1_d: "Masalah: calon siswa perlu mengenal program dan tahu levelnya. Kami buat website dengan peta kampus 3D interaktif, tes penempatan, dan login siswa.",
      wrk2_d: "Masalah: latihan IELTS butuh umpan balik yang cepat. Kami buat platform untuk empat kemampuan dengan umpan balik AI untuk Writing dan Speaking.",
      wrk_visit: "Kunjungi situs",
      prc_title: "Dari masalah sampai jalan",
      prc1_t: "Diskusi",
      prc1_d: "Kamu ceritakan masalahnya. Kami cari sumbernya.",
      prc2_t: "Rancang",
      prc2_d: "Ruang lingkup, fitur, dan alur disepakati sebelum coding.",
      prc3_t: "Bangun & uji",
      prc3_d: "Dibangun bertahap dan diuji sebelum diluncurkan.",
      prc4_t: "Luncur & dukung",
      prc4_d: "Go-live, serah terima, dan dukungan lanjutan.",
      founder_title: "Bicara langsung dengan pendirinya",
      founder_text: "Tidak perlu paham istilah teknis. Ceritakan bagian usahamu yang paling merepotkan, lalu kita cari mana yang layak dikerjakan lebih dulu.",
      founder_alt: "Pendiri Digicrati",
      founder_cap: "Foto dibuat dengan bantuan AI.",
      faq_title: "Pertanyaan umum",
      faq1_q: "Berapa biaya pembuatan website atau sistem?",
      faq1_a: "Tergantung ruang lingkup dan kompleksitas. Konsultasi awal tanpa biaya, lalu kami kirim estimasi setelah memahami kebutuhanmu.",
      faq2_q: "Berapa lama pengerjaannya?",
      faq2_a: "Landing page lebih singkat dibanding sistem custom. Estimasi waktu kami berikan setelah tahap diskusi, bukan janji di awal.",
      faq3_q: "Saya belum tahu apa yang dibutuhkan.",
      faq3_a: "Tidak masalah. Ceritakan kondisi usahamu, kami bantu menentukan langkah paling masuk akal untuk dikerjakan lebih dulu.",
      faq4_q: "Apakah melayani UMKM dan perusahaan besar?",
      faq4_a: "Ya. Pendekatannya disesuaikan: sederhana dan hemat untuk UMKM, terstruktur dan aman untuk perusahaan.",
      cta_title: "Masalah apa yang paling ingin kamu bereskan?",
      cta_sub: "Kirim ceritanya lewat WhatsApp, kami balas secepatnya.",
      foot: "Jasa website, sistem, dan otomasi bisnis",
      skip: "Lewati ke konten",
      nav_work: "Portofolio",
      nav_process: "Proses",
      nav_faq: "FAQ",
      cta_work: "Lihat portofolio",
      wa_text: "Halo Digicrati, saya ingin konsultasi. Masalah usaha saya:"
    },
    en: {
      title: "Websites & Business Systems | Digicrati",
      desc: "Lost orders or messy data? Digicrati builds websites, systems, and automation for small businesses, course centres, and companies. Chat on WhatsApp.",
      nav_solutions: "Solutions",
      hero_title: "Lost orders, messy data? We fix that.",
      hero_sub: "Digicrati builds websites, systems, and business automation that solve your day-to-day work problems, starting with the most painful one.",
      cta_wa: "Tell us your problem",
      sol_title: "Problems we help you solve",
      p1_t: "Orders come in by chat, and some get missed",
      p1_d: "Customers fill in an order form and it lands in one list. No retyping.",
      p1_s: "Ordering system",
      p2_t: "People search Google and cannot find you",
      p2_d: "A fast, mobile-friendly website with a sound SEO structure so it can be found.",
      p2_s: "Website development and SEO",
      p3_t: "Student sign-ups are still recorded by hand",
      p3_d: "Prospective students register and take a placement test online, and the data is saved right away.",
      p3_s: "Course centre websites",
      p4_t: "Hours go into copying data and building reports",
      p4_d: "Repetitive work runs automatically, with AI only where it actually helps.",
      p4_s: "Automation and AI integration",
      p5_t: "Data is scattered across files and apps",
      p5_d: "One dashboard that brings the data together, so decisions do not wait for a recap.",
      p5_s: "Custom web apps and dashboards",
      wrk_title: "What we have built",
      wrk1_d: "Problem: prospective students need to explore the programmes and find their level. We built a website with an interactive 3D campus map, a placement test, and student login.",
      wrk2_d: "Problem: IELTS practice needs fast feedback. We built a platform for all four skills with AI feedback on Writing and Speaking.",
      wrk_visit: "Visit site",
      prc_title: "From problem to working solution",
      prc1_t: "Discuss",
      prc1_d: "You describe the problem. We find where it starts.",
      prc2_t: "Design",
      prc2_d: "Scope, features, and flow are agreed before any coding.",
      prc3_t: "Build & test",
      prc3_d: "Built in stages and tested before launch.",
      prc4_t: "Launch & support",
      prc4_d: "Go-live, handover, and ongoing support.",
      founder_title: "Talk directly to the founder",
      founder_text: "No technical terms needed. Tell us which part of your business causes the most trouble, and we will work out what to tackle first.",
      founder_alt: "Founder of Digicrati",
      founder_cap: "Photo made with AI assistance.",
      faq_title: "Frequently asked questions",
      faq1_q: "How much does a website or system cost?",
      faq1_a: "It depends on scope and complexity. The first consultation is free, and we send an estimate once we understand your needs.",
      faq2_q: "How long does it take?",
      faq2_a: "A landing page is much quicker than a custom system. We give a timeline after the discussion, not a promise up front.",
      faq3_q: "I do not know what I need yet.",
      faq3_a: "That is fine. Tell us about your business and we will help decide the most sensible first step.",
      faq4_q: "Do you work with both small and large companies?",
      faq4_a: "Yes. Simple and cost-conscious for small businesses, structured and secure for companies.",
      cta_title: "Which problem do you want solved first?",
      cta_sub: "Send it over WhatsApp and we will reply as soon as we can.",
      foot: "Websites, systems, and business automation",
      skip: "Skip to content",
      nav_work: "Work",
      nav_process: "Process",
      nav_faq: "FAQ",
      cta_work: "See our work",
      wa_text: "Hello Digicrati, I would like a consultation. My business problem is:"
    }
  };

  function detect() {
    try {
      var saved = localStorage.getItem('lang-choice');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) { /* storage unavailable */ }
    return 'id';
  }

  function apply(lang) {
    var d = I18N[lang];
    document.documentElement.lang = lang;
    document.title = d.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', d.desc);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (d[key] !== undefined) el.textContent = d[key];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.alt = d[el.getAttribute('data-i18n-alt')];
    });
    var wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(d.wa_text);
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa; });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang');
      try { localStorage.setItem('lang-choice', lang); } catch (e) { /* ignore */ }
      apply(lang);
    });
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  apply(detect());
})();
