# IRIS CSV template columns: 1099-NEC, 1099-MISC, 1099-INT, 1099-DIV and 19 more

The header rows of the tax year 2025 CSV templates the IRS publishes for its IRIS Taxpayer Portal, as plain text you can diff and search.

- [1099-NEC header row](1099-NEC-ty2025-header.csv), 54 columns
- [1099-MISC header row](1099-MISC-ty2025-header.csv), 64 columns

These are for reading and comparing. For filing, use the template from your own IRIS account: the IRS says headers must match it exactly, [including spaces, commas and spelling](https://www.irs.gov/pub/irs-efile/iris-working-group-meeting-03122025.pdf) (page 11). As of December 22, 2026, the [IRS page](https://www.irs.gov/filing/e-file-information-returns-with-iris) lists templates for tax years 2022 to 2025. The 2026 forms add boxes, so check the 2026 header row against this one before you rely on it.

## Where a normal export doesn't fit

- An EIN is written XX-XXXXXXX and an SSN XXX-XX-XXXX. Excel drops leading zeros when it reads the column as a number.
- ZIP codes in New England and New Jersey lose their leading zero the same way.
- Business names and personal names go in different columns. Accounting exports usually have one name column.
- One CSV holds up to 250 records, and the portal submits up to 100 forms at a time ([Pub 5717](https://www.irs.gov/pub/irs-pdf/p5717.pdf)).
- Submitted forms are real returns, so don't press submit on a test.

## If you have an old FIRE file

The IRS says FIRE [no longer accepts information returns](https://www.irs.gov/e-file-providers/filing-information-returns-electronically-fire), and IRIS doesn't read its 750-character records. [read-fire.mjs](read-fire.mjs) lists the payees in a FIRE file as a plain CSV you can open in Excel (free, needs Node.js):

```
node read-fire.mjs file.txt > payees.csv
```

How the format works: [reading an old FIRE file](reading-a-fire-file.md). The positions come from [Publication 1220](https://www.irs.gov/pub/irs-pdf/p1220.pdf). I've only run it on made-up records, so compare the output with your original forms. The output has full tax IDs in it; keep it off shared drives.

For the IRIS columns instead of a plain list, there's a [browser converter](https://vendor-1099-csv.musunsai.workers.dev/fire-to-iris-csv?ref=github) for 1099-NEC and 1099-MISC. The first 3 records are free and the full file is $19.

## If IRIS rejects the file you filled in

I also put up a [free checker](https://vendor-1099-csv.musunsai.workers.dev/iris-csv-error?ref=github) that lists the rows and columns that break the IRS formatting rules: headings, hidden commas, line breaks, ZIPs, tax IDs, amounts. The file is read in your browser and isn't uploaded. It uses the tax year 2025 rules.

## State uploads that take the same file

Arkansas and Massachusetts want their own 1099-NEC and 1099-MISC upload and accept the IRIS CSV layout, with the State 1 columns filled in. [Rules and official links](https://vendor-1099-csv.musunsai.workers.dev/state-1099-csv?ref=github), read on December 30, 2026. We haven't uploaded a file to either state yet.

## If your vendors are in QuickBooks Online

Addresses are in the Vendor Contact List and payments are in the 1099 Transaction Detail Report, so neither export is enough alone. [How to join the two](https://vendor-1099-csv.musunsai.workers.dev/quickbooks-1099-iris-csv?ref=github). Tested on made-up files in that layout, not on a real export.

## Columns for the other forms

Tax year 2025, from the IRS formatting guidelines. Each file lists every column in order with its format.

| Form | What it reports | Columns |
|---|---|---:|
| [Form 1098](forms/1098.md) | Mortgage interest | 54 |
| [1098-E](forms/1098-e.md) | Student loan interest | 35 |
| [1098-T](forms/1098-t.md) | Tuition | 38 |
| [1099-A](forms/1099-a.md) | Abandoned or acquired property | 41 |
| [1099-B](forms/1099-b.md) | Broker proceeds | 59 |
| [1099-C](forms/1099-c.md) | Canceled debt | 43 |
| [1099-DIV](forms/1099-div.md) | Dividends | 69 |
| [1099-G](forms/1099-g.md) | Government payments | 59 |
| [1099-INT](forms/1099-int.md) | Interest | 66 |
| [1099-K](forms/1099-k.md) | Payment card and third-party network | 72 |
| [1099-OID](forms/1099-oid.md) | Original issue discount | 62 |
| [1099-PATR](forms/1099-patr.md) | Cooperative distributions | 68 |
| [1099-Q](forms/1099-q.md) | Education program payments | 43 |
| [1099-R](forms/1099-r.md) | Retirement distributions | 67 |
| [1099-S](forms/1099-s.md) | Real estate proceeds | 42 |
| [1099-SA](forms/1099-sa.md) | HSA and MSA distributions | 41 |
| [Form 3921](forms/3921.md) | Incentive stock option exercise | 50 |
| [Form 3922](forms/3922.md) | Employee stock purchase plan transfer | 44 |
| [Form 5498](forms/5498.md) | IRA contributions | 64 |
| [5498-SA](forms/5498-sa.md) | HSA and MSA contributions | 42 |
| [Form W-2G](forms/w-2g.md) | Gambling winnings | 53 |

## If you file a different form

The IRS publishes separate CSV layouts for the other information returns. I set up [one page per form](https://vendor-1099-csv.musunsai.workers.dev/iris-csv?ref=github) for 21 of them, including 1099-INT, 1099-DIV, 1099-R, 1099-S, 1098, 1098-T and W-2G. Each page lists the columns and turns a spreadsheet into that layout. It needs the blank template you download from the IRIS portal, because the headings have to match it exactly. The first 3 records are free and a full file is $19. I haven't tested these files with a live IRIS account.

## If you're starting from a vendor list

I made [Vendor1099](https://vendor-1099-csv.musunsai.workers.dev/?ref=github), a browser page that reads an Excel, QuickBooks or Xero vendor list, shows which rows need fixing, and writes this layout. Checking is free, and so is a file with your first 3 records. Full downloads cost $19 once for the filing season. Your list isn't uploaded.

It hasn't been tested inside a live IRIS account yet. If you try it and IRIS rejects something, please open an issue with the error text. Don't post names or tax IDs.

The [web version](https://vendor-1099-csv.musunsai.workers.dev/iris-csv-template?ref=github) shows the same columns with their spreadsheet letters, plus notes on tax IDs, names, addresses and amounts.

Below, an asterisk (\*) means the header has one in the IRS template. A column without it isn't always optional: a business still needs a business name, and a person needs a first and last name.

## 1099-NEC columns

1. Form Type
2. Tax Year
3. Payer TIN Type\*
4. Payer Taxpayer ID Number\*
5. Payer Name Type\*
6. Payer Business or Entity Name Line 1
7. Payer Business or Entity Name Line 2
8. Payer First Name
9. Payer Middle Name
10. Payer Last Name (Surname)
11. Payer Suffix
12. Payer Country\*
13. Payer Address Line 1\*
14. Payer Address Line 2
15. Payer City/Town\*
16. Payer State/Province/Territory\*
17. Payer ZIP/Postal Code\*
18. Payer Phone Type
19. Payer Phone
20. Recipient TIN Type
21. Recipient Taxpayer ID Number
22. Recipient Name Type\*
23. Recipient Business or Entity Name Line 1
24. Recipient Business or Entity Name Line 2
25. Recipient First Name
26. Recipient Middle Name
27. Recipient Last Name (Surname)
28. Recipient Suffix
29. Recipient Country\*
30. Recipient Address Line 1\*
31. Recipient Address Line 2
32. Recipient City/Town\*
33. Recipient State/Province/Territory\*
34. Recipient ZIP/Postal Code\*
35. Office Code
36. Form Account Number
37. 2nd TIN Notice
38. Box 1 - Nonemployee Compensation
39. Box 2 - Payer made direct sales totaling $5,000 or more of consumer products to a recipient for resale
40. Box 3 - Excess golden parachute payments
41. Box 4 - Federal income tax withheld
42. Combined Federal/State Filing (CF/SF)
43. State 1
44. State 1 - State Tax Withheld
45. State 1 - State/Payer state number
46. State 1 - State income
47. State 1 - Local income tax withheld
48. State 1 - Special Data Entries
49. State 2
50. State 2 - State Tax Withheld
51. State 2 - State/Payer state number
52. State 2 - State income
53. State 2 - Local income tax withheld
54. State 2 - Special Data Entries

## 1099-MISC columns

1. Form Type
2. Tax Year
3. Payer TIN Type\*
4. Payer Taxpayer ID Number\*
5. Payer Name Type\*
6. Payer Business or Entity Name Line 1
7. Payer Business or Entity Name Line 2
8. Payer First Name
9. Payer Middle Name
10. Payer Last Name (Surname)
11. Payer Suffix
12. Payer Country\*
13. Payer Address Line 1\*
14. Payer Address Line 2
15. Payer City/Town\*
16. Payer State/Province/Territory\*
17. Payer ZIP/Postal Code\*
18. Payer Phone Type
19. Payer Phone
20. Recipient TIN Type
21. Recipient Taxpayer ID Number
22. Recipient Name Type\*
23. Recipient Business or Entity Name Line 1
24. Recipient Business or Entity Name Line 2
25. Recipient First Name
26. Recipient Middle Name
27. Recipient Last Name (Surname)
28. Recipient Suffix
29. Recipient Country\*
30. Recipient Address Line 1\*
31. Recipient Address Line 2
32. Recipient City/Town\*
33. Recipient State/Province/Territory\*
34. Recipient ZIP/Postal Code\*
35. Office Code
36. Form Account Number
37. FATCA Filing Requirements
38. 2nd TIN Notice
39. Box 1 - Rents
40. Box 2 - Royalties
41. Box 3 - Other income
42. Box 4 - Federal income tax withheld
43. Box 5 - Fishing boat proceeds
44. Box 6 - Medical and health care payments
45. Box 7 - Direct sales of $5,000 or more of consumer products to a recipient for resale
46. Box 8 - Substitute payments in lieu of dividends or interest
47. Box 9 - Crop insurance proceeds
48. Box 10 - Gross proceeds paid to an attorney
49. Box 11 - Fish purchased for resale
50. Box 12 - Section 409A deferrals
51. Box 15 - Nonqualified deferred compensation
52. Combined Federal/State Filing (CF/SF)
53. State 1
54. State 1 - State Tax Withheld
55. State 1 - State/Payer state number
56. State 1 - State income
57. State 1 - Local income tax withheld
58. State 1 - Special Data Entries
59. State 2
60. State 2 - State Tax Withheld
61. State 2 - State/Payer state number
62. State 2 - State income
63. State 2 - Local income tax withheld
64. State 2 - Special Data Entries

---

Not affiliated with the IRS, Intuit or Xero. This is about file layout and isn't tax advice.
