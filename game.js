{
const MIN = 3, MAX = 12, KEY = 'imposter';
const $ = id => document.getElementById(id);

// lang and players: remembered until changed. used: words already played. round: null on the start screen.
// Words and categories are stored by their English name, so a round reads the same after a language change.
const state = { lang: navigator.language?.startsWith('af') ? 'af' : 'en', players: 4, used: [], round: null };
let open = false;    // is a secret on screen? Never saved, so a reload always comes back hidden.
let changedAt = 0;

const category = en => WORDS.find(c => c.en === en);
const word = r => category(r.category)?.words.find(w => w.en === r.word);

try {
  const old = JSON.parse(localStorage.getItem(KEY)) ?? {};
  if (Object.hasOwn(TEXT, old.lang)) state.lang = old.lang;
  if (Number.isInteger(old.players) && old.players >= MIN && old.players <= MAX) state.players = old.players;
  if (Array.isArray(old.used)) state.used = old.used;
  if (old.round && word(old.round)) state.round = old.round;
} catch { /* storage blocked or damaged: play with the defaults */ }

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* play on without saving */ } };

const random = n => {   // 0 to n-1, every number equally likely
  const limit = 2 ** 32 - 2 ** 32 % n, box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (box[0] >= limit);
  return box[0] % n;
};
const pick = list => list[random(list.length)];

function deal() {
  const key = (c, w) => `${c.en}: ${w.en}`;
  const fresh = c => c.words.filter(w => !state.used.includes(key(c, w)));
  let left = WORDS.filter(c => fresh(c).length);
  if (!left.length) { state.used = []; left = WORDS; }
  const last = state.used.at(-1)?.split(': ')[0];   // avoid the same category twice in a row
  const c = pick(left.length > 1 ? left.filter(c => c.en !== last) : left);
  const w = pick(fresh(c));
  state.used.push(key(c, w));
  // step: look, then clues, vote, caught, word
  state.round = { players: state.players, category: c.en, word: w.en, imposter: random(state.players), first: random(state.players), step: 'look', player: 0 };
}

const screens = {
  start: t => ({ lead: t.tagline, big: t.name, note: t.howMany, go: t.start }),
  look: (t, r, c, w) => ({
    turn: t.turn(r.player + 1, r.players),
    ...(!open ? { lead: t.categoryIs, big: c, note: t.private }
      : r.player === r.imposter ? { lead: t.youAre, big: t.name, note: t.blend }
      : { lead: t.wordIs, big: w, note: t.quiet }),
    go: !open ? t.showWord : r.player + 1 < r.players ? t.pass : t.hide,
  }),
  clues: (t, r, c) => ({ turn: t.category(c), lead: t.firstClue, big: t.player(r.first + 1), note: t.clues, go: t.ready }),
  vote: (t, r, c) => ({ turn: t.category(c), lead: t.timeTo, big: t.vote, note: t.point, go: t.reveal }),
  caught: (t, r, c) => ({ turn: t.category(c), lead: t.imposterWas, big: t.player(r.imposter + 1), note: t.guess, go: t.showTheWord }),
  word: (t, r, c, w) => ({ turn: t.category(c), lead: t.wordWas, big: w, note: t.wasImposter(r.imposter + 1), go: t.again }),
};

function draw() {
  const { round: r, lang } = state, t = TEXT[lang], step = r?.step ?? 'start';
  const s = screens[step](t, r, r && category(r.category)[lang], r && word(r)[lang]);
  document.documentElement.lang = lang;
  document.documentElement.dataset.screen = step === 'look' && !open ? 'handover' : step === 'look' ? 'secret' : step;
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = t[el.dataset.text];
  for (const id of ['turn', 'lead', 'big', 'note', 'go']) $(id).textContent = s[id] ?? '';
  $('big').style.setProperty('--len', Math.max(6, ...s.big.split(/[ -]/).map(w => w.length)));
  $('language').hidden = $('count').hidden = step !== 'start';
  $('turn').hidden = step === 'start';
  $('quit').hidden = step === 'start' || step === 'word';
  $('other').hidden = step !== 'word';
  $(`lang-${lang}`).checked = true;
  $('count').ariaLabel = t.players;
  $('fewer').ariaLabel = t.fewer;
  $('more').ariaLabel = t.more;
  $('players').textContent = state.players;
  $('fewer').disabled = state.players === MIN;
  $('more').disabled = state.players === MAX;
}

function show() {
  save();
  draw();
  changedAt = performance.now();
  $('said').classList.remove('pop');
  void $('said').offsetWidth;   // restart the animation
  $('said').classList.add('pop');
}

$('go').addEventListener('click', () => {
  // A double tap must not skip a player or flash the next person's word.
  if (performance.now() - changedAt < 450) return;
  const r = state.round;
  if (!r || r.step === 'word') { open = false; deal(); }
  else if (r.step === 'look') {
    if (open && ++r.player === r.players) r.step = 'clues';
    open = !open;
  }
  else r.step = { clues: 'vote', vote: 'caught', caught: 'word' }[r.step];
  show();
});

const setPlayers = n => { state.players = Math.min(MAX, Math.max(MIN, n)); save(); draw(); };
$('fewer').addEventListener('click', () => setPlayers(state.players - 1));
$('more').addEventListener('click', () => setPlayers(state.players + 1));

$('language').addEventListener('change', e => { state.lang = e.target.value; save(); draw(); });

const toStart = () => { state.round = null; open = false; show(); };
$('other').addEventListener('click', toStart);
$('quit').addEventListener('click', () => $('leave').showModal());
$('leave').addEventListener('close', () => {
  if ($('leave').returnValue === 'quit') toStart();
  $('leave').returnValue = '';
});

// Leaving the app hides the word, so it isn't sitting there when the phone wakes up.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && open) { open = false; draw(); }
});

const eyes = (x, y, look) => [x - 15, x + 15].map(e => `<circle cx="${e}" cy="${y}" r="10" fill="#fff"/><circle cx="${e + look}" cy="${y + 1}" r="5" fill="#1a1016"/>`).join('');
const body = (x, w, y, c) => `<path d="M${x} 210V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V210z" fill="var(--${c})"/><path d="M${x + w} 210V${y + w / 2}a${w / 2} ${w / 2} 0 0 0-${w / 2}-${w / 2}q${w * .32} ${w * .2} ${w * .26} ${w * .62}V210z" opacity=".12"/>`;
const smile = d => `<path d="${d}" fill="none" stroke="#1a1016" stroke-width="4" stroke-linecap="round"/>`;
const crew = document.querySelector('.crew');
crew.setAttribute('preserveAspectRatio', 'xMidYMax meet');
crew.innerHTML =
  body(96, 104, 52, 'b') + eyes(148, 104, 4) + '<circle cx="148" cy="136" r="7" fill="#1a1016"/>' +
  body(296, 96, 74, 'd') + eyes(357, 122, -4) + smile('M346 146q11 11 22 0') +
  body(8, 112, 92, 'a') + eyes(64, 146, 5) + smile('M53 172q11 11 22 0') +
  body(192, 124, 16, 'c') +
  '<path d="M196 76q58-20 116 0l-2 24q-20 18-44 4l-12-7-12 7q-24 14-44-4z" fill="#1a1016"/>' + eyes(254, 86, -5) + smile('M242 128q14 8 26-5');

draw();
}
