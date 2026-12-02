(function () {
  'use strict';

  var WA_NUMBER = '6282162009165';

  var I18N = {
    id: {
      skip: 'Lewati ke konten',
      nav_for: 'Untuk Siapa', nav_services: 'Layanan', nav_process: 'Proses', nav_work: 'Portofolio', nav_faq: 'FAQ',
      hero_badge: 'Mitra digital untuk UMKM & Korporasi',
      hero_title: 'Digitalisasi bisnismu, tanpa bingung.',
      hero_sub: 'Kami mengubah proses yang manual dan berantakan menjadi website, sistem, dan otomasi yang benar-benar dipakai — supaya kamu bisa fokus mengembangkan bisnis.',
      cta_wa: 'Konsultasi via WhatsApp', cta_work: 'Lihat portofolio',
      aud_title: 'Pilih jalur yang sesuai dengan bisnismu',
      smb_title: 'UMKM', smb_desc: 'Langkah pertama go-digital yang sederhana, terjangkau, dan langsung terasa dampaknya.',
      smb_1: 'Belum terlihat di Google dan media sosial', smb_2: 'Pesanan dan pencatatan masih manual', smb_3: 'Tidak tahu harus mulai dari mana',
      corp_title: 'Korporasi', corp_desc: 'Sistem yang rapi, aman, dan bisa berkembang bersama tim dan proses bisnis kamu.',
      corp_1: 'Proses internal tersebar di banyak tools', corp_2: 'Pekerjaan berulang yang menyita waktu tim', corp_3: 'Butuh dashboard, integrasi, atau fitur AI',
      srv_title: 'Layanan',
      srv1_t: 'Website & Landing Page', srv1_d: 'Cepat, rapi di ponsel, dan siap ditemukan di mesin pencari.',
      srv2_t: 'Sistem & Web App Custom', srv2_d: 'Aplikasi sesuai alur kerjamu: pemesanan, inventori, portal, dashboard.',
      srv3_t: 'Otomasi & Integrasi AI', srv3_d: 'Kurangi kerja manual berulang dan tambahkan fitur AI di tempat yang relevan.',
      srv4_t: 'SEO Teknis & Performa', srv4_d: 'Struktur, kecepatan, dan metadata yang benar sebagai fondasi visibilitas online.',
      prc_title: 'Cara kerja',
      prc1_t: 'Diskusi', prc1_d: 'Kami pahami masalah dan tujuan bisnismu.',
      prc2_t: 'Rancang', prc2_d: 'Ruang lingkup, fitur, dan alur disepakati sebelum coding.',
      prc3_t: 'Bangun & uji', prc3_d: 'Dibangun bertahap dan diuji sebelum diluncurkan.',
      prc4_t: 'Luncur & dukung', prc4_d: 'Go-live, serah terima, dan dukungan lanjutan.',
      wrk_title: 'Portofolio', tag_live: 'Live', tag_stg: 'Staging',
      wrk1_d: 'Website pusat kursus bahasa Inggris untuk memperkenalkan program dan metode belajar kepada calon siswa.',
      wrk2_d: 'Platform latihan IELTS online (Listening, Reading, Writing) dengan umpan balik Writing berbasis AI. Masih tahap staging.',
      wrk_visit: 'Kunjungi situs →', wrk_preview: 'Lihat pratinjau →',
      faq_title: 'Pertanyaan umum',
      faq1_q: 'Berapa biayanya?', faq1_a: 'Tergantung ruang lingkup dan kompleksitas. Konsultasi awal tanpa biaya, lalu kami kirim estimasi setelah memahami kebutuhanmu.',
      faq2_q: 'Berapa lama pengerjaannya?', faq2_a: 'Landing page lebih singkat dibanding sistem custom. Estimasi waktu kami berikan setelah tahap diskusi, bukan janji di awal.',
      faq3_q: 'Saya belum tahu apa yang dibutuhkan.', faq3_a: 'Tidak masalah. Ceritakan kondisi bisnismu, kami bantu menentukan langkah paling masuk akal untuk dikerjakan lebih dulu.',
      faq4_q: 'Apakah melayani UMKM dan perusahaan besar?', faq4_a: 'Ya. Pendekatannya disesuaikan: sederhana dan hemat untuk UMKM, terstruktur dan aman untuk korporasi.',
      cta_title: 'Siap mulai digitalisasi?', cta_sub: 'Ceritakan kebutuhanmu, kami balas secepatnya.',
      foot: 'Digitalisasi bisnis untuk UMKM & Korporasi',
      wa_text: 'Halo Digicrati, saya ingin konsultasi soal digitalisasi bisnis.',
      title: 'Digicrati — Digitalisasi Bisnis untuk UMKM & Korporasi',
      desc: 'Digicrati membantu UMKM dan perusahaan mendigitalisasi bisnis: website, sistem custom, otomasi, dan integrasi AI. Konsultasi via WhatsApp.'
    },
    en: {
      skip: 'Skip to content',
      nav_for: 'Who It\'s For', nav_services: 'Services', nav_process: 'Process', nav_work: 'Work', nav_faq: 'FAQ',
      hero_badge: 'Digital partner for SMEs & Corporates',
      hero_title: 'Digitalize your business, without the confusion.',
      hero_sub: 'We turn manual, scattered operations into websites, systems, and automations that actually get used — so you can focus on growing.',
      cta_wa: 'Chat on WhatsApp', cta_work: 'See our work',
      aud_title: 'Pick the path that fits your business',
      smb_title: 'Small business (UMKM)', smb_desc: 'A simple, affordable first step into digital, with impact you can feel right away.',
      smb_1: 'Not visible on Google or social media', smb_2: 'Orders and records are still manual', smb_3: 'Not sure where to start',
      corp_title: 'Corporate', corp_desc: 'Clean, secure systems that scale with your teams and business processes.',
      corp_1: 'Internal processes scattered across many tools', corp_2: 'Repetitive work eating up team time', corp_3: 'Need dashboards, integrations, or AI features',
      srv_title: 'Services',
      srv1_t: 'Website & Landing Page', srv1_d: 'Fast, mobile-friendly, and ready to be found on search engines.',
      srv2_t: 'Custom Systems & Web Apps', srv2_d: 'Apps built around your workflow: ordering, inventory, portals, dashboards.',
      srv3_t: 'Automation & AI Integration', srv3_d: 'Cut repetitive manual work and add AI features where they actually help.',
      srv4_t: 'Technical SEO & Performance', srv4_d: 'Correct structure, speed, and metadata as the foundation of online visibility.',
      prc_title: 'How we work',
      prc1_t: 'Discuss', prc1_d: 'We understand your problem and business goals.',
      prc2_t: 'Design', prc2_d: 'Scope, features, and flow are agreed before any coding.',
      prc3_t: 'Build & test', prc3_d: 'Built in stages and tested before launch.',
      prc4_t: 'Launch & support', prc4_d: 'Go-live, handover, and ongoing support.',
      wrk_title: 'Our work', tag_live: 'Live', tag_stg: 'Staging',
      wrk1_d: 'Website for an English learning centre, introducing its programs and teaching method to prospective students.',
      wrk2_d: 'Online IELTS practice platform (Listening, Reading, Writing) with AI-powered Writing feedback. Currently in staging.',
      wrk_visit: 'Visit site →', wrk_preview: 'View preview →',
      faq_title: 'Frequently asked questions',
      faq1_q: 'How much does it cost?', faq1_a: 'It depends on scope and complexity. The first consultation is free, and we send an estimate once we understand your needs.',
      faq2_q: 'How long does it take?', faq2_a: 'A landing page is much quicker than a custom system. We give a timeline after the discussion, not a promise up front.',
      faq3_q: 'I don\'t know what I need yet.', faq3_a: 'That\'s fine. Tell us about your business and we\'ll help decide the most sensible thing to do first.',
      faq4_q: 'Do you work with both small and large companies?', faq4_a: 'Yes. The approach is tailored: simple and cost-conscious for SMEs, structured and secure for corporates.',
      cta_title: 'Ready to go digital?', cta_sub: 'Tell us what you need and we\'ll reply as soon as we can.',
      foot: 'Business digitalization for SMEs & Corporates',
      wa_text: 'Hello Digicrati, I\'d like to discuss digitalizing my business.',
      title: 'Digicrati — Business Digitalization for SMEs & Corporates',
      desc: 'Digicrati helps small businesses and companies go digital: websites, custom systems, automation, and AI integration. Consult via WhatsApp.'
    }
  };

  function detect() {
    try {
      var saved = localStorage.getItem('lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) { /* storage unavailable */ }
    return (navigator.language || '').toLowerCase().indexOf('id') === 0 ? 'id' : 'en';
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
    var wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(d.wa_text);
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa; });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  apply(detect());
})();
