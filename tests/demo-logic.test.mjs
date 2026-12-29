import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, normalizeWa, toCsv, loadList } from '../demo/kursus/logic.js';

const ok = { nama: 'Siswa Contoh', wa: '0800 0000 0001', program: 'IELTS', jadwal: 'Malam' };

test('nomor WhatsApp diubah ke format 62', () => {
  assert.equal(normalizeWa('0800-0000-0001'), '6280000000001');
  assert.equal(normalizeWa('+62 800 0000 0001'), '6280000000001');
  assert.equal(normalizeWa('80000000001'), '6280000000001');
});

test('isian lengkap tidak menghasilkan kesalahan', () => {
  assert.deepEqual(validate(ok), {});
});

test('isian kosong dan nomor terlalu pendek ditolak', () => {
  assert.deepEqual(Object.keys(validate({ nama: ' ', wa: '', program: '', jadwal: '' })), ['nama', 'wa', 'program', 'jadwal']);
  assert.deepEqual(Object.keys(validate({ ...ok, wa: '0812' })), ['wa']);
});

test('CSV mengutip isian dan menetralkan rumus spreadsheet', () => {
  const csv = toCsv([{ ...ok, nama: '=HYPERLINK("x")', status: 'Baru', tanggal: '30/12' }]);
  const [head, row] = csv.split('\r\n');
  assert.equal(head, 'Tanggal,Nama,WhatsApp,Program,Jadwal,Status');
  assert.match(row, /"'=HYPERLINK\(""x""\)"/);
});

test('data tersimpan yang rusak diganti data contoh', () => {
  const seed = [{ nama: 'Contoh' }];
  assert.deepEqual(loadList(null, seed), seed);
  assert.deepEqual(loadList('{rusak', seed), seed);
  assert.deepEqual(loadList('{"a":1}', seed), seed);
  assert.deepEqual(loadList('[]', seed), []);
});

test('versi Inggris menerima nomor dengan kode negara mana pun', () => {
  for (const wa of ['+60 12-345 6789', '0065 8123 4567', '+44 7700 900123']) {
    assert.deepEqual(validate({ ...ok, wa }, 'en'), {}, wa);
  }
  assert.equal(normalizeWa('0065 8123 4567', 'en'), '6581234567');
});

test('versi Inggris meminta kode negara dan memberi pesan berbahasa Inggris', () => {
  assert.equal(validate({ ...ok, wa: '012 345 6789' }, 'en').wa, 'Enter a WhatsApp number with its country code, for example +44 7700 900123.');
  assert.ok(validate({ ...ok, wa: '12345' }, 'en').wa);
  assert.equal(validate({ ...ok, nama: '' }, 'en').nama, "Enter the student's name.");
});

test('CSV versi Inggris memakai judul kolom Inggris', () => {
  assert.equal(toCsv([], 'en'), 'Date,Name,WhatsApp,Programme,Schedule,Status');
});
