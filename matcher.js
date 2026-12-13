// Yojana Saathi, reference implementation of the matching logic.
// The same vocabulary is used by every scheme in schemes.json, so this one
// function covers all twelve. A blank answer never excludes anyone: it turns
// the result into "check this" instead of "no".

const BANDS = {
  under_1l: [0, 100000],
  '1_2.5l': [100000, 250000],
  '2.5_5l': [250000, 500000],
  above_5l: [500000, Infinity]
};

const FLAGS = ['bpl', 'sc_st', 'disability', 'widow', 'no_pucca_house', 'no_lpg', 'income_tax'];

function evaluate(scheme, a) {
  const must = (scheme.match && scheme.match.must) || {};
  const failed = [];
  const unknown = [];

  for (const key of Object.keys(must)) {
    const want = must[key];
    switch (key) {
      case 'age_min':
        if (a.age == null) unknown.push('your age');
        else if (a.age < want) failed.push('age is under ' + want);
        break;
      case 'age_max':
        if (a.age == null) unknown.push('your age');
        else if (a.age > want) failed.push('age is over ' + want);
        break;
      case 'gender':
        if (!a.gender) unknown.push('your gender');
        else if (!want.includes(a.gender)) failed.push('gender does not fit');
        break;
      case 'area':
        if (!a.area) unknown.push('rural or urban');
        else if (!want.includes(a.area)) failed.push('area does not fit');
        break;
      case 'occupation':
        if (!a.occupation) unknown.push('what work you do');
        else if (!want.includes(a.occupation)) failed.push('work does not fit');
        break;
      case 'income_max_annual': {
        const band = BANDS[a.income];
        if (!band) unknown.push('your yearly family income');
        else if (band[0] > want) failed.push('income is above the limit');
        else if (band[1] > want) unknown.push('your exact income');
        break;
      }
      case 'income_tax_false':
        if (a.flags.income_tax == null) unknown.push('whether you pay income tax');
        else if (a.flags.income_tax === true) failed.push('you pay income tax');
        break;
      default:
        if (FLAGS.includes(key)) {
          const got = a.flags[key];
          if (got == null) unknown.push('whether ' + key.replace(/_/g, ' '));
          else if (got !== want) failed.push(key.replace(/_/g, ' ') + ' does not fit');
        } else {
          unknown.push(key);
        }
    }
  }

  if (failed.length) return { status: 'no', failed, unknown };
  if (unknown.length) return { status: 'check', failed, unknown };
  return { status: 'match', failed, unknown };
}

function matchAll(schemes, answers) {
  const out = { match: [], check: [], no: [] };
  for (const s of schemes) {
    const r = evaluate(s, answers);
    out[r.status].push({ scheme: s, result: r });
  }
  return out;
}

if (typeof module !== 'undefined') module.exports = { evaluate, matchAll, BANDS, FLAGS };
