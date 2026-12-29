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
