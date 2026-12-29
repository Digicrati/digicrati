import { validate, normalizeWa, toCsv, loadList } from './logic.js';

const KUNCI = 'demo-kursus';
const STATUS = ['Baru', 'Dihubungi', 'Terdaftar'];
// nomor 0800... sengaja bukan nomor seluler, supaya tidak menuju orang sungguhan
const CONTOH = [
  { nama: 'Siswa Contoh A', wa: '6280000000001', program: 'General English', jadwal: 'Sore', status: 'Baru', tanggal: '28/12' },
  { nama: 'Siswa Contoh B', wa: '6280000000002', program: 'IELTS Preparation', jadwal: 'Akhir pekan', status: 'Dihubungi', tanggal: '27/12' },
  { nama: 'Siswa Contoh C', wa: '6280000000003', program: 'English for Kids', jadwal: 'Pagi', status: 'Terdaftar', tanggal: '26/12' },
];

const $ = (id) => document.getElementById(id);
const contoh = () => CONTOH.map((r) => ({ ...r }));
let raw = null;
try { raw = localStorage.getItem(KUNCI); } catch { /* penyimpanan diblokir */ }
let list = loadList(raw, contoh());
let saring = 'Semua';
let terbaru = null;

function simpan() {
  try { localStorage.setItem(KUNCI, JSON.stringify(list)); } catch { /* penyimpanan diblokir */ }
}

function el(tag, teks, attr = {}) {
  const e = document.createElement(tag);
  if (teks) e.textContent = teks;
  for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
  return e;
}

function gambar() {
  $('filters').replaceChildren(...['Semua', ...STATUS].map((s) => {
    const jumlah = s === 'Semua' ? list.length : list.filter((r) => r.status === s).length;
    const b = el('button', `${s} (${jumlah})`, { type: 'button', 'aria-pressed': String(s === saring) });
    b.addEventListener('click', () => { saring = s; gambar(); });
    return b;
  }));

  const tampil = list.filter((r) => saring === 'Semua' || r.status === saring);
  $('empty').hidden = tampil.length > 0;
  $('list').replaceChildren(...tampil.map((r) => {
    const li = el('li', '', r === terbaru ? { class: 'baru' } : {});
    const data = el('div');
    data.append(el('strong', r.nama), el('small', `${r.program}, ${r.jadwal}. Masuk ${r.tanggal}`));

    const pilih = el('select', '', { 'aria-label': `Status ${r.nama}` });
    pilih.append(...STATUS.map((s) => el('option', s)));
    pilih.value = r.status;
    pilih.addEventListener('change', () => { r.status = pilih.value; terbaru = null; simpan(); gambar(); });

    const sapa = `Halo ${r.nama}, terima kasih sudah mendaftar ${r.program}.`;
    const chat = el('a', 'Chat WA', { href: `https://wa.me/${r.wa}?text=${encodeURIComponent(sapa)}`, target: '_blank', rel: 'noopener' });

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
  const salah = validate(isi);
  for (const k of ['nama', 'wa', 'program', 'jadwal']) {
    $('err-' + k).textContent = salah[k] ?? '';
    f.elements[k].setAttribute('aria-invalid', String(k in salah));
  }
  $('ok').textContent = '';
  const pertama = Object.keys(salah)[0];
  if (pertama) return f.elements[pertama].focus();

  terbaru = {
    nama: isi.nama.trim(), wa: normalizeWa(isi.wa), program: isi.program, jadwal: isi.jadwal,
    status: 'Baru', tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit' }),
  };
  list.unshift(terbaru);
  saring = 'Semua';
  simpan();
  gambar();
  f.reset();
  $('ok').textContent = 'Terdaftar. Datanya sudah masuk ke daftar.';
});

$('unduh').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob(['﻿' + toCsv(list)], { type: 'text/csv;charset=utf-8' }));
  el('a', '', { href: url, download: 'pendaftar-contoh.csv' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

$('ulang').addEventListener('click', () => {
  list = contoh();
  saring = 'Semua';
  terbaru = null;
  simpan();
  gambar();
});

gambar();
