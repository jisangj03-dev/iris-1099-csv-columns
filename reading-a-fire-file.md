# How to read an old IRS FIRE file (the 750-character 1099 format)

The IRS says it [no longer accepts information returns through FIRE](https://www.irs.gov/e-file-providers/filing-information-returns-electronically-fire), the system that accepted fixed-width text files for years. Its replacement, IRIS, has a web portal that takes CSV. So if last year's 1099s are sitting in a `.txt` file made by old accounting software, you may need to get the names, addresses and tax IDs back out of it.

Every record is 750 characters, counting the line break if there is one (positions 749-750). The first character tells you what it is:

| First character | Record |
|---|---|
| T | who sent the file |
| A | a payer (the business that paid people) |
| B | one payee, so one 1099 |
| C | totals for the payer above |
| K | state totals |
| F | end of file |

An A record applies to every B record after it, until the next A. That means you can read the file top to bottom and only remember the current payer.

## The positions you need

These come from [IRS Publication 1220](https://www.irs.gov/pub/irs-pdf/p1220.pdf). Positions start at 1, not 0.

| Record | Positions | Field |
|---|---|---|
| A | 26-27 | type of return (`NE` is 1099-NEC, `A` is 1099-MISC) |
| A | 53-92 | payer name |
| B | 6 | G or C if it's a corrected return |
| B | 11 | tax ID type: 1 is an EIN, 2 is an SSN, ITIN or ATIN |
| B | 12-20 | tax ID, no dashes |
| B | 55-270 | 18 amounts, 12 characters each |
| B | 288-327 | name |
| B | 328-367 | name, second line |
| B | 368-407 | street address |
| B | 448-487 | city |
| B | 488-489 | state |
| B | 490-498 | ZIP |

If position 287 of a B record is 1, the payee is outside the US and positions 448-498 don't split into city, state and ZIP.

## The script

```js
import { readFileSync } from 'node:fs';

const text = readFileSync(process.argv[2], 'latin1').replace(/\x1a/g, '');
const records = /[\r\n]/.test(text.trimEnd())
  ? text.split(/\r\n|\r|\n/).filter((l) => l.trim())
  : text.match(/[^]{1,750}/g);

const at = (r, from, to = from) => r.slice(from - 1, to).trim();
const CODES = '123456789ABCDEFGHJ';

let payer = '';
for (const r of records) {
  if (r[0] === 'A') payer = at(r, 53, 92);
  if (r[0] !== 'B') continue;
  const amounts = [...CODES]
    .map((code, i) => [code, Number(at(r, 55 + 12 * i, 66 + 12 * i) || 0) / 100])
    .filter(([, dollars]) => dollars);
  console.log(payer, '|', at(r, 288, 327), at(r, 328, 367), '|', at(r, 368, 407), '|', at(r, 448, 487), at(r, 488, 489), at(r, 490, 498), '|', amounts);
}
```

Save it as `read.mjs` and run `node read.mjs yourfile.txt`. On a made-up record it prints:

```
MADE UP BOOKS LLC | MARIA ANN RIVERA  | 9 OAK AVE, APT 2 | WACO TX 76701 | [ [ '1', 2500.5 ], [ '4', 10.25 ] ]
```

I left the tax ID out of the printout so it doesn't end up in your terminal history. [read-fire.mjs](read-fire.mjs) is a longer version that writes a CSV with every field above. That CSV has full tax IDs in it. Import the columns as text, or Excel drops leading zeros.

## Four things that trip people up

**Some files have no line breaks.** Certain programs write one record per line and others write one long string. The script checks for a line break first and cuts every 750 characters if there isn't one.

**Amounts have no decimal point.** `000000250050` is $2,500.50. Divide by 100, or every amount comes out 100 times too large.

**The amount slots go 1 to 9, then A to H, then J.** There's no I. What each slot means depends on the form: on a 1099-NEC, slot 1 is nonemployee compensation and slot 4 is federal tax withheld.

**Corrected returns look like ordinary ones.** Check position 6, or you may count the same payee twice.

## Getting from there to IRIS

You need an IRIS TCC to use the portal; a FIRE TCC doesn't work there. IRIS also wants different columns. The 1099-NEC template for tax year 2025 has 54 of them, tax IDs need their dashes back, and a person's name has to be split into first and last while a business name goes in its own column. FIRE keeps both kinds of name in the same field, so the tax ID type is your best hint for which is which. A sole proprietor can use an EIN, so check those by eye.

The [README](README.md) lists all the template columns. I also made a [converter that runs in the browser](https://vendor-1099-csv.musunsai.workers.dev/fire-to-iris-csv?ref=github-fire) for 1099-NEC and 1099-MISC. It's my product: checking the file and the first 3 records are free, and a full file costs $19. It leaves out corrected returns, foreign addresses, records with state tax withheld and some MISC boxes, and tells you which ones. I haven't been able to test it in a live IRIS account yet, so look over the output before you upload it.

This is about the file format, not tax advice.

*I used an AI assistant (Claude) to write the script and this guide, and checked the positions against Publication 1220.*
