import { validate, normalizeWa, toCsv, loadList } from './logic.js';

const LANG = document.documentElement.lang === 'en' ? 'en' : 'id';
// nomor contoh sengaja bukan nomor sungguhan, supaya tidak menuju orang lain
const T = {
  id: {
    kunci: 'demo-kursus', status: ['Baru', 'Dihubungi', 'Terdaftar'], semua: 'Semua', chat: 'Chat WA',
    masuk: 'Masuk', label: 'Status', locale: 'id-ID', berkas: 'pendaftar-contoh.csv',
    sapa: (r) => `Halo ${r.nama}, terima kasih sudah mendaftar ${r.program}.`,
    ok: 'Terdaftar. Datanya sudah masuk ke daftar.',
    contoh: [
      { nama: 'Siswa Contoh A', wa: '6280000000001', program: 'General English', jadwal: 'Sore', status: 'Baru', tanggal: '28/12' },
      { nama: 'Siswa Contoh B', wa: '6280000000002', program: 'IELTS Preparation', jadwal: 'Akhir pekan', status: 'Dihubungi', tanggal: '27/12' },
      { nama: 'Siswa Contoh C', wa: '6280000000003', program: 'English for Kids', jadwal: 'Pagi', status: 'Terdaftar', tanggal: '26/12' },
    ],
  },
  en: {
    kunci: 'demo-course', status: ['New', 'Contacted', 'Enrolled'], semua: 'All', chat: 'WhatsApp',
    masuk: 'Received', label: 'Status of', locale: 'en-GB', berkas: 'sample-sign-ups.csv',
    sapa: (r) => `Hello ${r.nama}, thank you for signing up for ${r.program}.`,
    ok: 'Signed up. It is now on the list.',
    contoh: [
      { nama: 'Sample Student A', wa: '99900000001', program: 'General English', jadwal: 'Afternoon', status: 'New', tanggal: '28/12' },
      { nama: 'Sample Student B', wa: '99900000002', program: 'IELTS Preparation', jadwal: 'Weekend', status: 'Contacted', tanggal: '27/12' },
      { nama: 'Sample Student C', wa: '99900000003', program: 'English for Kids', jadwal: 'Morning', status: 'Enrolled', tanggal: '26/12' },
    ],
  },
}[LANG];
const STATUS = T.status;

const $ = (id) => document.getElementById(id);
const contoh = () => T.contoh.map((r) => ({ ...r }));
let raw = null;
try { raw = localStorage.getItem(T.kunci); } catch { /* penyimpanan diblokir */ }
let list = loadList(raw, contoh());
let saring = T.semua;
let terbaru = null;

function simpan() {
  try { localStorage.setItem(T.kunci, JSON.stringify(list)); } catch { /* penyimpanan diblokir */ }
}

function el(tag, teks, attr = {}) {
  const e = document.createElement(tag);
  if (teks) e.textContent = teks;
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
  return e;
}

function gambar() {
  $('filters').replaceChildren(...[T.semua, ...STATUS].map((s) => {
    const jumlah = s === T.semua ? list.length : list.filter((r) => r.status === s).length;
    const b = el('button', `${s} (${jumlah})`, { type: 'button', 'aria-pressed': String(s === saring) });
    b.addEventListener('click', () => { saring = s; gambar(); });
    return b;
  }));

  const tampil = list.filter((r) => saring === T.semua || r.status === saring);
  $('empty').hidden = tampil.length > 0;
  $('list').replaceChildren(...tampil.map((r) => {
    const li = el('li', '', r === terbaru ? { class: 'baru' } : {});
    const data = el('div');
    data.append(el('strong', r.nama), el('small', `${r.program}, ${r.jadwal}. ${T.masuk} ${r.tanggal}`));

    const pilih = el('select', '', { 'aria-label': `${T.label} ${r.nama}` });
    pilih.append(...STATUS.map((s) => el('option', s)));
    pilih.value = r.status;
    pilih.addEventListener('change', () => { r.status = pilih.value; terbaru = null; simpan(); gambar(); });

    const sapa = T.sapa(r);
    const chat = el('a', T.chat, { href: `https://wa.me/${r.wa}?text=${encodeURIComponent(sapa)}`, target: '_blank', rel: 'noopener' });

    const aksi = el('div', '', { class: 'aksi' });
    aksi.append(pilih, chat);
    li.append(data, aksi);
    return li;
  }));
}

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const isi = Object.fromEntries(new FormData(f));
  const salah = validate(isi, LANG);
  for (const k of ['nama', 'wa', 'program', 'jadwal']) {
    $('err-' + k).textContent = salah[k] ?? '';
    f.elements[k].setAttribute('aria-invalid', String(k in salah));
  }
  $('ok').textContent = '';
  const pertama = Object.keys(salah)[0];
  if (pertama) return f.elements[pertama].focus();

  terbaru = {
    nama: isi.nama.trim(), wa: normalizeWa(isi.wa, LANG), program: isi.program, jadwal: isi.jadwal,
    status: STATUS[0], tanggal: new Date().toLocaleDateString(T.locale, { day: '2-digit', month: '2-digit' }),
  };
  list.unshift(terbaru);
  saring = T.semua;
  simpan();
  gambar();
  f.reset();
  $('ok').textContent = T.ok;
});

$('unduh').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob(['﻿' + toCsv(list, LANG)], { type: 'text/csv;charset=utf-8' }));
  el('a', '', { href: url, download: T.berkas }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

$('ulang').addEventListener('click', () => {
  list = contoh();
  saring = T.semua;
  terbaru = null;
  simpan();
  gambar();
});

gambar();
