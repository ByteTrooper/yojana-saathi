# Yojana Saathi

Twelve government schemes, six questions, one answer in the language the person speaks.

A person in a village or a small town may qualify for four or five central schemes and have heard of none of them. The information exists, but it sits on a dozen ministry websites, in English, in FAQ PDFs, and it assumes you already know the scheme's name. You cannot search for a scheme you have never heard of.

Yojana Saathi asks six questions in plain language and returns the schemes that person can actually claim: what they get, why they qualify, the documents to carry, the office to visit, and the official page each fact came from.

## Run it

No build step, no dependencies, no API keys. Open `index.html`, or serve the folder:

```
python3 -m http.server 8000
```

## The six questions

1. Age
2. Gender
3. Village or city
4. What work you do
5. Yearly family income
6. What is true for the household: BPL card, SC or ST, severe disability, widowed, no pucca house, no LPG connection, anyone paying income tax, someone studying

A blank answer never excludes anyone. It downgrades a scheme to "worth checking" and says which fact is missing.

## The twelve schemes

| Scheme | Who it is for | Source |
|---|---|---|
| PM-KISAN | Landholding farmers, up to 2 hectares | [pmkisan.gov.in](https://pmkisan.gov.in/Documents/FAQPMKISAN.pdf) |
| Ayushman Bharat PM-JAY | Bottom 40 per cent, SECC 2011 list | [nha.gov.in](https://nha.gov.in/PM-JAY) |
| Atal Pension Yojana | 18 to 40, not an income-tax payer | [pfrda.org.in](https://www.pfrda.org.in/w/faqs/atal-pension-yojana) |
| Old age pension (IGNOAPS) | 60 and above, BPL | [nsap.nic.in](https://nsap.nic.in/circular.do?method=faq) |
| Widow pension (IGNWPS) | Widows 40 to 59, BPL | [nsap.nic.in](https://nsap.nic.in/circular.do?method=faq) |
| Disability pension (IGNDPS) | Severe disability, 18 to 59, BPL | [nsap.nic.in](https://nsap.nic.in/circular.do?method=faq) |
| Ujjwala LPG connection | Adult woman, poor household, no LPG | [pmuy.gov.in](https://pmuy.gov.in/faq.html) |
| PMAY-Gramin | Rural household with no pucca house | [pmayg.nic.in](https://pmayg.nic.in/netiayHome/questions.html) |
| Mudra loan | Micro enterprise, non-farm | [financialservices.gov.in](https://financialservices.gov.in/pradhan-mantri-mudra-yojana-pmmy) |
| PM Vishwakarma | Artisans in 18 traditional trades | [pmvishwakarma.gov.in](https://pmvishwakarma.gov.in/) |
| e-Shram card | Unorganised workers, 16 to 59 | [eshram.gov.in](https://www.eshram.gov.in/faqs) |
| Post-Matric Scholarship (SC) | SC students, post-matric | [socialjustice.gov.in](https://socialjustice.gov.in/schemes/25) |

Every fact was read on the official page linked above on 11 December 2026. Where a page did not state something, such as a documents list, the entry says so instead of filling the gap.

## Files

- `index.html` the form and the results area
- `app.js` reads the answers, builds the cards, keeps the document ticks
- `matcher.js` one matching function for all twelve schemes
- `schemes.json` the scheme data, with a source and a checked date on each
- `test.js` five personas, run with `node test.js`

## What this is not

Guidance, not a guarantee. Every card says to confirm at the official portal or the government office before applying.
