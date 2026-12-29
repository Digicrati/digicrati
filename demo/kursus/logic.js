const KOLOM = [['Tanggal', 'tanggal'], ['Nama', 'nama'], ['WhatsApp', 'wa'], ['Program', 'program'], ['Jadwal', 'jadwal'], ['Status', 'status']];

export function normalizeWa(value) {
  const d = String(value).replace(/\D/g, '');
  if (d.startsWith('0')) return '62' + d.slice(1);
  if (d.startsWith('8')) return '62' + d;
  return d;
}

export function validate({ nama, wa, program, jadwal }) {
  const salah = {};
  if (!nama.trim()) salah.nama = 'Isi nama calon siswa.';
  if (!/^628\d{7,12}$/.test(normalizeWa(wa))) salah.wa = 'Isi nomor WhatsApp aktif, contohnya 08xx xxxx xxxx.';
  if (!program) salah.program = 'Pilih program.';
  if (!jadwal) salah.jadwal = 'Pilih jadwal.';
  return salah;
}

// sel yang diawali = + - @ dibaca spreadsheet sebagai rumus
function sel(v) {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n']/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

export function toCsv(list) {
  return [KOLOM.map(([judul]) => judul).join(','), ...list.map((row) => KOLOM.map(([, k]) => sel(row[k])).join(','))].join('\r\n');
}

export function loadList(raw, seed) {
  try {
    const list = JSON.parse(raw);
    if (Array.isArray(list)) return list;
  } catch { /* data rusak: pakai contoh */ }
  return seed;
}
