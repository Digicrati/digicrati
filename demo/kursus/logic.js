const KOLOM = ['tanggal', 'nama', 'wa', 'program', 'jadwal', 'status'];
const TEKS = {
  id: {
    judul: ['Tanggal', 'Nama', 'WhatsApp', 'Program', 'Jadwal', 'Status'],
    nama: 'Isi nama calon siswa.',
    wa: 'Isi nomor WhatsApp aktif, contohnya 08xx xxxx xxxx.',
    program: 'Pilih program.',
    jadwal: 'Pilih jadwal.',
  },
  en: {
    judul: ['Date', 'Name', 'WhatsApp', 'Programme', 'Schedule', 'Status'],
    nama: "Enter the student's name.",
    wa: 'Enter a WhatsApp number with its country code, for example +44 7700 900123.',
    program: 'Choose a programme.',
    jadwal: 'Choose a schedule.',
  },
};

// id: nomor lokal diubah ke 62. en: wajib diawali + atau 00 (kode negara)
export function normalizeWa(value, lang = 'id') {
  const teks = String(value).trim();
  const d = teks.replace(/\D/g, '');
  if (lang === 'en') {
    if (teks.startsWith('+')) return d;
    return d.startsWith('00') ? d.slice(2) : '';
  }
  if (d.startsWith('0')) return '62' + d.slice(1);
  if (d.startsWith('8')) return '62' + d;
  return d;
}

export function validate({ nama, wa, program, jadwal }, lang = 'id') {
  const pesan = TEKS[lang];
  const pola = lang === 'en' ? /^[1-9]\d{7,14}$/ : /^628\d{7,12}$/;
  const salah = {};
  if (!nama.trim()) salah.nama = pesan.nama;
  if (!pola.test(normalizeWa(wa, lang))) salah.wa = pesan.wa;
  if (!program) salah.program = pesan.program;
  if (!jadwal) salah.jadwal = pesan.jadwal;
  return salah;
}

// sel yang diawali = + - @ dibaca spreadsheet sebagai rumus
function sel(v) {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n']/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

export function toCsv(list, lang = 'id') {
  return [TEKS[lang].judul.join(','), ...list.map((row) => KOLOM.map((k) => sel(row[k])).join(','))].join('\r\n');
}

export function loadList(raw, seed) {
  try {
    const list = JSON.parse(raw);
    if (Array.isArray(list)) return list;
  } catch { /* data rusak: pakai contoh */ }
  return seed;
}
