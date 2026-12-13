// Yojana Saathi, page logic. Plain JavaScript, no framework, no build step.

let SCHEMES = [];
const ANSWER_FLAGS = ['bpl', 'sc_st', 'disability', 'widow', 'no_pucca_house', 'no_lpg', 'income_tax'];

function readAnswers() {
  const flags = {};
  for (const f of ANSWER_FLAGS) {
    const box = document.querySelector('[data-flag="' + f + '"]');
    flags[f] = box.checked ? true : null;
  }
  // "studying" is a fact about the household, not one of the matching flags.
  const studying = document.querySelector('[data-flag="studying"]').checked;
  const occupation = document.getElementById('occupation').value || null;
  return {
    age: document.getElementById('age').value ? Number(document.getElementById('age').value) : null,
    gender: document.getElementById('gender').value || null,
    area: document.getElementById('area').value || null,
    occupation: studying && !occupation ? 'student' : occupation,
    income: document.getElementById('income').value || null,
    flags
  };
}

function whyMatched(scheme, result) {
  if (result.status === 'match') return 'You match every question this scheme asks.';
  const bits = result.unknown.slice(0, 3);
  return 'Almost: we still need to know ' + bits.join(', ') + '.';
}

function card(entry) {
  const s = entry.scheme;
  const el = document.createElement('article');
  el.className = 'card ' + entry.result.status;

  const docs = (s.documents || []).map(function (d) {
    return '<label class="tick"><input type="checkbox"> ' + d + '</label>';
  }).join('');
  const docsNote = s.documents_note ? '<p class="note">' + s.documents_note + '</p>' : '';

  const needs = ((s.match && s.match.also_needs) || []).map(function (n) {
    return '<li>' + n + '</li>';
  }).join('');

  el.innerHTML =
    '<h3>' + s.name + '</h3>' +
    '<p class="give">' + s.what_you_get + '</p>' +
    '<p class="why">' + whyMatched(s, entry.result) + '</p>' +
    (needs ? '<h4>Carry or check</h4><ul>' + needs + '</ul>' : '') +
    (docs || docsNote ? '<h4>Documents</h4><div class="docs">' + docs + docsNote + '</div>' : '') +
    '<p class="how"><strong>How to apply:</strong> ' + s.how_to_apply + '</p>' +
    '<p class="src"><a href="' + s.source_url + '" target="_blank" rel="noopener">' + s.source_title + '</a> &middot; checked ' + (s.checked_on || '') + '</p>';
  return el;
}

function render() {
  const answers = readAnswers();
  const result = matchAll(SCHEMES, answers);
  const cards = document.getElementById('cards');
  const list = result.match.concat(result.check);
  cards.innerHTML = '';

  document.getElementById('count').textContent =
    result.match.length + ' scheme' + (result.match.length === 1 ? '' : 's') + ' you match' +
    (result.check.length ? ', and ' + result.check.length + ' worth checking' : '') + '.';

  for (const entry of list) cards.appendChild(card(entry));
  document.getElementById('results').hidden = false;
}

async function start() {
  const res = await fetch('schemes.json');
  const data = await res.json();
  SCHEMES = data.schemes.map(function (s) {
    s.checked_on = data.meta.last_checked;
    return s;
  });
  document.getElementById('stamp').textContent =
    'Scheme facts checked ' + data.meta.last_checked + '. ' + data.schemes.length + ' schemes.';
}

document.getElementById('qform').addEventListener('submit', function (e) {
  e.preventDefault();
  render();
});
document.getElementById('print').addEventListener('click', function () { window.print(); });
start();
