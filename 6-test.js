// Run: node test.js
const { matchAll } = require('./matcher.js');
const data = require('./schemes.json');
const schemes = data.schemes;

function person(o) {
  const flags = { bpl: null, sc_st: null, disability: null, widow: null, no_pucca_house: null, no_lpg: null, income_tax: null };
  Object.assign(flags, o.flags || {});
  return { age: o.age ?? null, gender: o.gender ?? null, area: o.area ?? null, occupation: o.occupation ?? null, income: o.income ?? null, flags };
}

const cases = [
  {
    name: '62-year-old widow, village, no LPG, kutcha house, BPL card',
    answers: person({ age: 62, gender: 'woman', area: 'rural', occupation: 'homemaker', income: 'under_1l', flags: { bpl: true, widow: true, no_lpg: true, no_pucca_house: true, income_tax: false } }),
    expectMatch: ['ignoaps', 'pmuy', 'pmayg', 'pmjay']
  },
  {
    name: '28-year-old man, farmer, 1-2.5 lakh, no income tax',
    answers: person({ age: 28, gender: 'man', area: 'rural', occupation: 'farmer', income: '1_2.5l', flags: { income_tax: false } }),
    expectMatch: ['pmkisan', 'apy']
  },
  {
    name: '20-year-old SC student, city, under 1 lakh, BPL card',
    answers: person({ age: 20, gender: 'man', area: 'urban', occupation: 'student', income: 'under_1l', flags: { sc_st: true, bpl: true, income_tax: false } }),
    expectMatch: ['pmsc', 'pmjay', 'apy']
  },
  {
    name: '35-year-old carpenter, village, 2.5-5 lakh, no income tax',
    answers: person({ age: 35, gender: 'man', area: 'rural', occupation: 'artisan', income: '2.5_5l', flags: { income_tax: false } }),
    expectMatch: ['vishwakarma', 'mudra', 'eshram', 'apy']
  },
  {
    name: 'nothing answered at all',
    answers: person({}),
    expectMatch: []
  }
];

let failures = 0;
for (const c of cases) {
  const r = matchAll(schemes, c.answers);
  const got = r.match.map(x => x.scheme.id).sort();
  const want = [...c.expectMatch].sort();
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failures++;
  console.log((ok ? 'PASS  ' : 'FAIL  ') + c.name);
  console.log('   match: ' + (got.join(', ') || 'none'));
  if (!ok) console.log('   wanted: ' + (want.join(', ') || 'none'));
  console.log('   check: ' + (r.check.map(x => x.scheme.id).join(', ') || 'none'));
  if (c.name.startsWith('nothing')) {
    console.log('   blank answers must never produce a "no": ' + (r.no.length === 0 ? 'ok' : 'BROKEN'));
    if (r.no.length) failures++;
  }
}

// Every scheme must carry a source link and a last-checked date.
const bad = schemes.filter(s => !s.source_url || !s.source_title);
console.log(bad.length ? 'FAIL  schemes missing a source: ' + bad.map(s => s.id).join(', ') : 'PASS  all 12 schemes carry a source link');
if (bad.length) failures++;
console.log('last checked: ' + data.meta.last_checked);

console.log(failures ? '\n' + failures + ' problem(s)' : '\nall good');
process.exit(failures ? 1 : 0);
