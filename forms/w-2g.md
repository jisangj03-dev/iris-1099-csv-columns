# Form W-2G IRIS CSV columns (tax year 2025)

Gambling winnings. The IRS template for the IRIS Taxpayer Portal has 53 columns, in this order.

An asterisk means the IRS guide marks the column with one. The format notes are shortened from the IRS guide, so check the guide for exceptions. The guide has a few spelling slips in its headings. For filing, use the blank template from your own IRIS account, because the header row has to match it exactly.

| # | Column | Format |
|---:|---|---|
| 1 | Form Type | text |
| 2 | Tax Year | text |
| 3 | Payer TIN Type\* | one of SSN, EIN |
| 4 | Payer Taxpayer ID Number\* | text |
| 5 | Payer Name Type\* | one of B, I |
| 6 | Payer Business or Entity Name Line 1 | text, up to 40 characters |
| 7 | Payer Business or Entity Name Line 2 | text, up to 40 characters |
| 8 | Payer First Name | text, up to 20 characters |
| 9 | Payer Middle Name | text, up to 20 characters |
| 10 | Payer Last Name (Surname) | text, up to 20 characters |
| 11 | Payer Suffix | text, up to 20 characters |
| 12 | Payer Country\* | 2-letter country code |
| 13 | Payer Address Line 1\* | text, up to 35 characters |
| 14 | Payer Address Line 2 | text, up to 35 characters |
| 15 | Payer City/Town\* | text, up to 40 characters |
| 16 | Payer State/Province/Territory\* | 2-letter code |
| 17 | Payer ZIP/Postal Code\* | ZIP or postal code |
| 18 | Payer Phone Type | one of D, I |
| 19 | Payer Phone | text |
| 20 | Winner TIN Type | one of SSN, EIN, ATIN, ITIN, QI-EIN, UND |
| 21 | Winner Taxpayer ID Number | text |
| 22 | Winner Name Type\* | one of B, I |
| 23 | Winner Business or Entity Name Line 1 | text, up to 40 characters |
| 24 | Winner Business or Entity Name Line 2 | text, up to 40 characters |
| 25 | Winner First Name | text, up to 20 characters |
| 26 | Winner Middle Name | text, up to 20 characters |
| 27 | Winner Last Name (Surname) | text, up to 20 characters |
| 28 | Winner Suffix | text, up to 20 characters |
| 29 | WInner Country\* | 2-letter country code |
| 30 | Winner Address Line 1\* | text, up to 35 characters |
| 31 | Winner Address Line 2 | text, up to 35 characters |
| 32 | Winner City/Town\* | text, up to 40 characters |
| 33 | Winner State/Province/Territory\* | 2-letter code |
| 34 | Winner ZIP/Postal Code\* | ZIP or postal code |
| 35 | Office Code | text |
| 36 | Box 1 - Reportable Winnings | amount, 2 decimals, no $ or commas |
| 37 | Box 2 - Date Won\* | MM/DD/YYYY |
| 38 | Box 3 - Type of Wager\* | one of 1, 2, 3, 4, 5, 6, 7, 8, 9 |
| 39 | Box 4 - Federal Income Tax Withheld | amount, 2 decimals, no $ or commas |
| 40 | Box 5 - Transaction | text, up to 10 characters |
| 41 | Box 6 - Race | text, up to 10 characters |
| 42 | Box 7 - Winnings From Identical Wagers | amount, 2 decimals, no $ or commas |
| 43 | Box 8 - Cashier | text, up to 10 characters |
| 44 | Box 10 - Window | text, up to 10 characters |
| 45 | Box 11 - First Identification no. | text, up to 40 characters |
| 46 | Box 12 - Second Identification no. | text, up to 40 characters |
| 47 | State/Payer’s State | 2-letter code |
| 48 | Box 13 - State/Payer’s State Identification Number | text, up to 24 characters |
| 49 | Box 14 - State Winnings | amount, 2 decimals, no $ or commas |
| 50 | Box 15 - State Income Tax Withheld | amount, 2 decimals, no $ or commas |
| 51 | Box 16 - Local Winnings | amount, 2 decimals, no $ or commas |
| 52 | Box 17 - Local Income Tax Withheld | amount, 2 decimals, no $ or commas |
| 53 | Box 18 - Name of Locality | text, up to 50 characters |

Source: [IRS TY2025 template formatting guidelines (ZIP)](https://www.irs.gov/pub/irs-efile/ty2025-template-formatting-guidelines.zip), updated January 14, 2026.

If your Form W-2G data is in Excel, [this page](https://vendor-1099-csv.musunsai.workers.dev/iris-csv/w-2g?ref=github) checks it against these rules and fills your blank template. It runs in the browser and nothing is uploaded. The first 3 records are free and a full file is $19. It hasn't been tested with a live IRIS account. I made it.

[All forms](../README.md#columns-for-the-other-forms)
