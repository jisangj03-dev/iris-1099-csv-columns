// node read-fire.mjs file.txt > payees.csv
// Lists the payees in an IRS FIRE file (Publication 1220, 750-character records) as a plain CSV.
// This is a readable list, not the IRIS upload layout. It doesn't check anything.
import { readFileSync } from 'node:fs';
const text = readFileSync(process.argv[2], 'latin1').replace(/\x1a/g, '');
// Some programs write one record per line, others write one unbroken string.
const records = /[\r\n]/.test(text.trimEnd()) ? text.split(/\r\n|\r|\n/).filter((l) => l.trim()) : text.match(/[^]{1,750}/g);
const at = (r, from, to = from) => r.slice(from - 1, to).trim(); // positions as printed in Pub. 1220, starting at 1
const CODES = '123456789ABCDEFGHJ'; // amount codes, 12 characters each from position 55
const csv = (row) => row.map((v) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v)).join(',');
console.log('Payer,Type,TIN type,TIN,Name,Name line 2,Address,City,State,ZIP,Corrected,Amounts');
let payer = '', type = '';
for (const r of records) {
  if (r[0] === 'A') { payer = at(r, 53, 92); type = at(r, 26, 27); }
  if (r[0] !== 'B') continue;
  // Outside the US (position 287 is 1), 448-498 is free text and doesn't split into city, state and ZIP.
  const place = at(r, 287) === '1' ? [at(r, 448, 498), '', ''] : [at(r, 448, 487), at(r, 488, 489), at(r, 490, 498)];
  const amounts = [...CODES].map((c, i) => [c, Number(at(r, 55 + 12 * i, 66 + 12 * i) || 0) / 100]).filter(([, v]) => v);
  console.log(csv([payer, type, { 1: 'EIN', 2: 'SSN/ITIN' }[at(r, 11)] || '', at(r, 12, 20), at(r, 288, 327), at(r, 328, 367),
    at(r, 368, 407), ...place, at(r, 6), amounts.map(([c, v]) => `${c}=${v.toFixed(2)}`).join(' ')]));
}
