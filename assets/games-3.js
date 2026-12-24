/* games.html – game script (3/3). Files load in order and share the global scope. */
'use strict';
function chybyGame() {
  var S = { sc: 0, found: [], miss: 0, hints: 0, total: 0, busy: false };
  function scene() {
    var c = CHYBY[S.sc]; S.found = []; S.busy = false;
    $('#pdots').innerHTML = CHYBY.map(function (_, i) { return '<i class="' + (i < S.sc ? 'ok' : (i === S.sc ? 'cur' : '')) + '"></i>'; }).join('');
    $('#content').innerHTML = '<div class="chhead"><span class="mono" style="font-weight:700;font-size:.8rem;color:var(--mut)">PICTURE ' + (S.sc + 1) + ' OF ' + CHYBY.length + ' · “MADE BY AI”</span>' +
      '<strong style="font-size:1.3rem">' + esc(c.name) + ': find 5 mistakes</strong></div>' +
      '<div class="chfound" id="chf">' + c.errs.map(function () { return '<i></i>'; }).join('') + '</div>' +
      '<div class="chpic"><svg id="chsvg" viewBox="0 0 400 300" role="img" aria-label="A picture with mistakes to find">' + c.svg + '<g id="chmarks"></g></svg></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.7rem;align-items:center"><button type="button" class="btn sm" id="chHint">💡 Hint</button><span class="note" style="font-size:.95rem">Tap right on the mistake in the picture.</span></div>' +
      '<div id="chfb" aria-live="polite"></div>';
    var svg = $('#chsvg');
    svg.addEventListener('pointerdown', function (e) {
      if (S.busy) return;
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var p = pt.matrixTransform(svg.getScreenCTM().inverse());
      var best = -1, bd = 1e9;
      c.errs.forEach(function (er, i) { if (S.found.indexOf(i) >= 0) return; var d = Math.hypot(er.x - p.x, er.y - p.y) - ((er.r || 30) - 30); if (d < bd) { bd = d; best = i; } });
      var tol = (svg.getBoundingClientRect().width < 500 ? 40 : 30);
      if (best >= 0 && bd <= tol) hit(best); else missAt(p.x, p.y);
    });
    $('#chHint').onclick = function () {
      var left = c.errs.map(function (_, i) { return i; }).filter(function (i) { return S.found.indexOf(i) < 0; }); if (!left.length) return;
      var er = c.errs[pick(left)]; S.hints++; sfx('click');
      $('#chmarks').insertAdjacentHTML('beforeend', '<circle class="chhint" cx="' + er.x + '" cy="' + er.y + '" r="40" fill="none" stroke="#FEBC2E" stroke-width="5"/>');
      setTimeout(function () { var h = $('.chhint'); if (h) h.remove(); }, 1600);
      setL('think', 'Look here!', '#FFF3CF');
    };
    R.keys = null;
    setL('think', S.sc === 0 ? 'This picture is by AI. Can you see the mistakes?' : 'Next picture! Search!', '#EEECFF');
  }
  function hit(i) {
    var c = CHYBY[S.sc], er = c.errs[i]; S.found.push(i); S.total++;
    $('#chmarks').insertAdjacentHTML('beforeend', '<g class="chmark"><circle cx="' + er.x + '" cy="' + er.y + '" r="26" fill="rgba(40,200,64,.18)" stroke="#28C840" stroke-width="5"/><circle cx="' + (er.x + 22) + '" cy="' + (er.y - 22) + '" r="11" fill="#17153B"/><text x="' + (er.x + 22) + '" y="' + (er.y - 18) + '" text-anchor="middle" font-size="12" font-weight="900" fill="#fff" font-family="Montserrat,sans-serif">' + S.found.length + '</text></g>');
    var dd = $$('#chf i'); if (dd[S.found.length - 1]) dd[S.found.length - 1].className = 'on';
    sfx('ok'); confettiAt($('#chsvg'), 14);
    $('#chfb').innerHTML = '<div class="fb ok"><span class="t">🔍 ' + esc(er.t) + '</span><span class="w">' + esc(er.w) + '</span></div>';
    var p = $('#pts'); if (p) p.textContent = (S.total * 100) + ' pts';
    if (S.found.length === c.errs.length) {
      S.busy = true; setL('star', 'All 5!', '#C9F2D2', 'jump');
      var last = S.sc + 1 >= CHYBY.length;
      $('#chfb').insertAdjacentHTML('beforeend', '<div class="nextrow" style="margin-top:.8rem"><button type="button" class="btn dark" id="chNext">' + (last ? 'Result ★' : 'Next picture →') + '</button></div>');
      var nb = $('#chNext'); nb.focus({ preventScroll: true });
      try { nb.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) {}
      nb.onclick = function () {
        if (last) {
          var bad = S.miss + S.hints, st = bad <= 3 ? 3 : (bad <= 8 ? 2 : 1);
          finish(15, 15, Math.max(0, 1500 - S.miss * 30 - S.hints * 60), { stars: st, sub: 'You found all 15 mistakes. Misses: ' + S.miss + '×, hints: ' + S.hints + '.', goal: 'For 3 ★ you may miss or use a hint at most 3×.' });
        } else { S.sc++; scene(); try { $('.stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) {} }
      };
    } else setL('happy', pick(['Got you!', 'Good eye!', 'Exactly!', 'Super!']), '#C9F2D2', 'jump');
  }
  function missAt(x, y) {
    S.miss++; sfx('bad');
    $('#chmarks').insertAdjacentHTML('beforeend', '<text class="chmiss" x="' + x + '" y="' + (y + 8) + '" text-anchor="middle" font-size="24" font-weight="900" fill="#FF5F57" stroke="#fff" stroke-width="1">✕</text>');
    var m = $$('.chmiss'); var l = m[m.length - 1]; setTimeout(function () { if (l) l.remove(); }, 800);
    setL('oops', 'Everything is fine here.', '#FFD6D3');
  }
  scene();
}

/* =====================================================================
   PEXESO O AI
   ===================================================================== */
var PEXESO = [
  ['🤖', 'Chatbot', 'A program you chat with like a person'],
  ['✍️', 'Prompt', 'A question or instruction you write to AI'],
  ['🌀', 'Hallucination', 'When AI makes up something untrue and sounds sure'],
  ['🎭', 'Deepfake', 'A fake video, photo or voice made by AI'],
  ['📚', 'Data', 'The examples AI learns from'],
  ['🔑', 'Password', 'A secret you never tell AI'],
  ['🔎', 'Check', 'See whether another reliable source says it too'],
  ['🧑‍🏫', 'A trusted adult', 'Who you tell when something online scares you']
];
function pexesoGame() {
  var pairs = shuffle(PEXESO).slice(0, 6), cards = [];
  pairs.forEach(function (p, i) { cards.push({ id: i, kind: 't', p: p }); cards.push({ id: i, kind: 'm', p: p }); });
  cards = shuffle(cards);
  var S = { open: [], done: 0, moves: 0, lock: false };
  $('#pdots').innerHTML = pairs.map(function () { return '<i></i>'; }).join('');
  $('#content').innerHTML = '<strong style="font-size:1.25rem">Find the pairs: a word and its meaning</strong>' +
    '<div class="pexo" id="pexo">' + cards.map(function (c, i) {
      return '<button type="button" class="pcard" data-i="' + i + '" aria-label="Karta ' + (i + 1) + ', face down"><span class="pin"><span class="pf pback" aria-hidden="true"><span class="pl">' + ludko('happy', 46) + '</span></span>' +
        '<span class="pf pfront ' + (c.kind === 't' ? 'pt' : 'pm') + '">' + (c.kind === 't' ? '<span class="pe">' + c.p[0] + '</span><b>' + esc(c.p[1]) + '</b>' : '<span>' + esc(c.p[2]) + '</span>') + '</span></span></button>';
    }).join('') + '</div><div class="note" id="pmoves" style="font-size:1rem">Moves: 0</div>';
  var els = $$('#pexo .pcard');
  els.forEach(function (b) { b.onclick = function () { flip(+b.getAttribute('data-i')); }; });
  setL('hi', 'Flip two cards!', '#EEECFF');
  R.keys = null;
  function flip(i) {
    var c = cards[i], el = els[i];
    if (S.lock || c.done || S.open.indexOf(i) >= 0) return;
    sfx('click'); el.classList.add('flip'); el.setAttribute('aria-label', c.kind === 't' ? c.p[1] : c.p[2]);
    S.open.push(i);
    if (S.open.length < 2) return;
    S.moves++; $('#pmoves').textContent = 'Moves: ' + S.moves;
    var a = cards[S.open[0]], b = cards[S.open[1]];
    if (a.id === b.id) {
      a.done = b.done = true; S.done++;
      S.open.forEach(function (k) { els[k].classList.add('match'); els[k].disabled = true; });
      S.open = []; sfx('ok'); confettiAt(el, 16);
      var d = $$('#pdots i')[S.done - 1]; if (d) d.className = 'ok';
      var pt = $('#pts'); if (pt) pt.textContent = (S.done * 100) + ' pts';
      setL('happy', a.p[0] + ' ' + a.p[1] + ' = ' + a.p[2].toLowerCase().replace(/^\S/, function (x) { return x; }), '#C9F2D2', 'jump');
      if (S.done === pairs.length) {
        var st = S.moves <= 10 ? 3 : (S.moves <= 15 ? 2 : 1);
        setTimeout(function () { finish(pairs.length, pairs.length, Math.max(100, 1200 - (S.moves - 6) * 60), { stars: st, sub: 'All ' + pairs.length + ' pairs in ' + S.moves + ' ' + plural(S.moves, 'move', 'moves', 'moves') + '.', goal: 'For 3 ★ do it in 10 moves or fewer.' }); }, reduce ? 200 : 1300);
      }
    } else {
      S.lock = true; setL('think', pick(['Hmm, that’s not a pair.', 'Try to remember where everything is!', 'Almost!']), '#EEECFF');
      setTimeout(function () { S.open.forEach(function (k) { els[k].classList.remove('flip'); els[k].setAttribute('aria-label', 'Karta ' + (k + 1) + ', face down'); }); S.open = []; S.lock = false; }, reduce ? 300 : 1100);
    }
  }
}

/* =====================================================================
   RISKUJ O AI
   ===================================================================== */
var RISKUJ = [
  { c: 'How AI works', i: '🧠', q: [
    { v: 100, q: 'What does AI learn from?', a: ['From examples and data', 'From magic spells', 'On its own from nothing'], w: 'AI needs lots and lots of examples.' },
    { v: 200, q: 'How does a language model write text?', a: ['It guesses the most likely next word', 'It copies one book', 'It reads minds'], w: 'The model keeps estimating which word fits best next.' },
    { v: 300, q: 'Why can AI answer unfairly?', a: ['The data it learned from had prejudices in it', 'Because it’s evil', 'That never happens'], w: 'AI repeats what it saw in the data. Mistakes and prejudices too.' }] },
  { c: 'Privacy', i: '🔒', q: [
    { v: 100, q: 'What do you never tell AI?', a: ['Your password', 'Your favorite color', 'A math question'], w: 'A password belongs to nobody else.' },
    { v: 200, q: 'When can you upload a friend’s photo to AI?', a: ['Only with their permission', 'Any time', 'When they’re not looking'], w: 'The photo belongs to your friend.' },
    { v: 300, q: 'Why not post online that your whole family is on vacation?', a: ['You’d be telling people nobody is home', 'It’s against the law', 'AI would be offended'], w: 'A burglar would know the home is empty.' }] },
  { c: 'Scams', i: '🚨', q: [
    { v: 100, q: 'Text: “You won an iPhone! Enter your card number.” What is it?', a: ['A scam', 'A prize', 'A gift from the bank'], w: 'A real prize never asks for your card number.' },
    { v: 200, q: 'A “grandson” calls from a new number and urgently wants money. What do you do?', a: ['I call him on a number I know', 'I send it right away', 'I read out my card number'], w: 'AI can copy a voice. Always check on a number you know.' },
    { v: 300, q: 'What is a deepfake?', a: ['A fake video, photo or voice made by AI', 'A deep well', 'A new phone'], w: 'A deepfake looks like a real person, but it’s made up.' }] },
  { c: 'AI at school', i: '🏫', q: [
    { v: 100, q: 'AI helps you with homework. What’s fair?', a: ['Have the material explained and write it yourself', 'Hand in AI’s text as your own', 'Not learn at all'], w: 'AI is a good teacher, but you have to do the learning.' },
    { v: 200, q: 'AI gives you a fact for your report. What do you do?', a: ['I check it in another source', 'I use it right away', 'I make up a source for it'], w: 'AI can be wrong, so check it.' },
    { v: 300, q: 'Who is responsible for a report AI helped with?', a: ['Me', 'AI', 'The teacher'], w: 'You are responsible for what you hand in.' }] }
];
var TEAMC = ['#FF5F57', '#28C840', '#FEBC2E', '#A29BFE'];
function riskujGame() {
  var S = { teams: [], turn: 0, used: {}, asked: 0, ok: 0 };
  $('#pdots').innerHTML = '';
  function setup() {
    $('#content').innerHTML = '<strong style="font-size:1.3rem">How many teams are playing?</strong><p class="note" style="font-size:1rem;margin:0">At home 1 player is fine, in class 2–4 teams. Teams take turns answering.</p>' +
      '<div class="rteams">' + [1, 2, 3, 4].map(function (n) { return '<button type="button" class="rtb" data-n="' + n + '"><b>' + n + '</b><span>' + (n === 1 ? 'player' : 'teams') + '</span></button>'; }).join('') + '</div>';
    $$('.rtb').forEach(function (b) { b.onclick = function () { var n = +b.getAttribute('data-n'); S.teams = []; for (var i = 0; i < n; i++) S.teams.push({ n: n === 1 ? 'You' : 'Team ' + (i + 1), p: 0, c: TEAMC[i] }); sfx('pop'); board(); }; });
    setL('hi', 'Welcome to the AI Quiz Show!', '#EEECFF');
  }
  function score() {
    return '<div class="rscore">' + S.teams.map(function (t, i) { return '<span class="rsc' + (i === S.turn ? ' on' : '') + '" style="--c:' + t.c + '"><b>' + esc(t.n) + '</b>' + t.p + ' pts</span>'; }).join('') + '</div>';
  }
  function board() {
    var left = 12 - S.asked;
    $('#content').innerHTML = score() + (S.teams.length > 1 ? '<strong style="font-size:1.15rem">Your turn: <span style="background:' + S.teams[S.turn].c + ';border:2px solid var(--ink);border-radius:999px;padding:.1rem .7rem">' + esc(S.teams[S.turn].n) + '</span>, pick a question</strong>' : '<strong style="font-size:1.15rem">Pick a category and points</strong>') +
      '<div class="rboard">' + RISKUJ.map(function (k) { return '<div class="rcol"><div class="rcat"><span aria-hidden="true">' + k.i + '</span>' + esc(k.c) + '</div>' + k.q.map(function (q, j) { var id = k.c + j, u = S.used[id]; return '<button type="button" class="rtile' + (u ? ' used ' + (u === 1 ? 'ok' : 'bad') : '') + '" data-id="' + esc(id) + '"' + (u ? ' disabled aria-label="Used"' : ' aria-label="' + esc(k.c) + ' for ' + q.v + ' points"') + '>' + (u ? (u === 1 ? '✓' : '✕') : q.v) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>' +
      '<span class="note">Left: ' + left + ' ' + plural(left, 'question', 'questions', 'questions') + '.</span>';
    $$('.rtile').forEach(function (b) { if (!b.disabled) b.onclick = function () { ask(b.getAttribute('data-id')); }; });
    if (!left) return end();
    setL('hi', S.teams.length > 1 ? S.teams[S.turn].n + ', your pick!' : 'Pick a question!', '#EEECFF');
  }
  function ask(id) {
    var k, q; RISKUJ.forEach(function (kk) { kk.q.forEach(function (qq, j) { if (kk.c + j === id) { k = kk; q = qq; } }); });
    var opts = shuffle(q.a.map(function (t, i) { return { t: t, ok: i === 0 }; })), team = S.teams[S.turn];
    sfx('pop');
    $('#content').innerHTML = score() + '<div class="rq2 pop"><div class="rqh"><span>' + k.i + ' ' + esc(k.c) + '</span><b>' + q.v + ' pts</b></div>' +
      (S.teams.length > 1 ? '<span class="note" style="font-size:.95rem">Answering: <b>' + esc(team.n) + '</b></span>' : '') +
      '<strong class="cqt">' + esc(q.q) + '</strong><div class="copts">' + opts.map(function (o, i) { return '<button type="button" class="copt" data-i="' + i + '"><span class="n">' + 'ABC'[i] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div><div id="rfb"></div></div>';
    setL('think', 'For ' + q.v + ' points!', '#FFF3CF');
    var done = false;
    var ans = function (i) {
      if (done) return; done = true;
      var ok = opts[i].ok; S.asked++; if (ok) { S.ok++; team.p += q.v; }
      S.used[id] = ok ? 1 : 2;
      $$('.rq2 .copt').forEach(function (b, j) { b.disabled = true; if (opts[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); else b.style.opacity = '.45'; });
      if (ok) { sfx('ok'); confettiAt($('.rq2'), 30); setL('happy', '+' + q.v + ' pre ' + team.n + '!', '#C9F2D2', 'jump'); } else { sfx('bad'); setL('oops', 'Not this time.', '#FFD6D3', 'shake'); }
      var pp = $('#pts'); if (pp) pp.textContent = S.teams.reduce(function (a, t) { return a + t.p; }, 0) + ' pts';
      $('#rfb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><span class="t">' + (ok ? '🎉 Correct! +' + q.v : '💡 The right answer: ' + esc(q.a[0])) + '</span><span class="w">' + esc(q.w) + '</span></div><div class="nextrow" style="margin-top:.8rem"><button type="button" class="btn dark" id="rNext">Back to the board →</button></div>';
      var nb = $('#rNext'); nb.focus({ preventScroll: true });
      nb.onclick = function () { S.turn = (S.turn + 1) % S.teams.length; sfx('click'); board(); };
      R.keys = function (e) { if (e.key === 'Enter' && document.activeElement !== nb) { e.preventDefault(); nb.click(); } };
    };
    $$('.rq2 .copt').forEach(function (b) { b.onclick = function () { ans(+b.getAttribute('data-i')); }; });
    R.keys = function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 3) ans(n - 1); };
  }
  function end() {
    var top = S.teams.slice().sort(function (a, b) { return b.p - a.p; }), r = S.ok / 12;
    var st = r >= 0.8 ? 3 : (r >= 0.5 ? 2 : (S.ok ? 1 : 0));
    var sub = S.teams.length > 1 ? (top[0].p === top[1].p ? 'It’s a tie! ' : top[0].n + ' wins with ' + top[0].p + ' points! ') + 'Correct together: ' + S.ok + ' of 12.' : 'Correct: ' + S.ok + ' of 12.';
    finish(S.ok, 12, top[0].p, { stars: st, sub: sub, goal: 'For 3 ★ you need at least 10 correct answers in total.' });
  }
  setup();
}

/* =====================================================================
   SORTING BELT
   ===================================================================== */
var PAS = [
  { t: 'Mom from her saved number: “Can you pick up bread on the way?”', k: 0, w: 'A known number, an everyday request, no money. Fine.' },
  { t: 'Bank in the official app: a $12 payment at a store where you just shopped.', k: 0, w: 'A payment you know about, in the official app. Fine.' },
  { t: 'Your teacher in the school app: “Don’t forget your crayons tomorrow.”', k: 0, w: 'A message in the school app from someone you know. Fine.' },
  { t: 'A friend in the class group chat: “Who’s playing soccer this afternoon?”', k: 0, w: 'An ordinary message from a friend. Fine.' },
  { t: 'A classmate: “Apparently there’s no school tomorrow!”', k: 1, w: 'Maybe it’s true, maybe not. Check on the school website or with a teacher.' },
  { t: 'Video: a tiger spotted in Central Park.', k: 1, w: 'The video could be edited or made by AI. Check the news.' },
  { t: 'AI says: “You can see the Great Wall of China from the Moon.”', k: 1, w: 'AI is wrong, the wall is far too narrow to see from the Moon. Check facts from AI.' },
  { t: 'Photo: a famous soccer player in a pink dress in a town square.', k: 1, w: 'A photo like that could be made by AI. Look at who posted it first.' },
  { t: '“You won an iPhone! Click and enter your card number.”', k: 2, w: 'A real prize never asks for your card number. Scam.' },
  { t: '“Hi Mom, I have a new number. Send me money, it’s urgent.”', k: 2, w: 'New number + money + rush = a typical scam.' },
  { t: '“Your package is waiting. Pay a $1.99 fee at this link.”', k: 2, w: 'A fake courier. The link wants your card details.' },
  { t: '“Invest $250 and get a guaranteed profit in a month!”', k: 2, w: 'There’s no such thing as a guaranteed profit. Scam.' },
  { t: 'Grandson’s voice on the phone: “Don’t tell Mom and Dad, send money.”', k: 2, w: 'AI can copy a voice. Secrecy and money = scam.' }
];
var BINS = [{ t: 'Fine', i: '✅', c: '#C9F2D2' }, { t: 'Check it', i: '🔎', c: '#FFF3CF' }, { t: 'Scam', i: '🚨', c: '#FFD6D3' }];
function pasGame() {
  var items = shuffle(shuffle(PAS.filter(function (p) { return p.k === 0; })).slice(0, 3).concat(shuffle(PAS.filter(function (p) { return p.k === 1; })).slice(0, 3), shuffle(PAS.filter(function (p) { return p.k === 2; })).slice(0, 4)));
  var calm = !!prefs.calm, S = { i: -1, ok: 0, res: [], x: 0, busy: false, raf: 0, last: 0, T: calm ? 13 : 9 };
  $('#pdots').innerHTML = items.map(function () { return '<i></i>'; }).join('');
  $('#content').innerHTML = '<strong style="font-size:1.2rem">Sort the messages before they reach the end of the belt!</strong>' +
    '<div class="belt"><div class="belt-track"></div><div class="belt-card" id="bcard"></div><div class="belt-end" aria-hidden="true">🗑️</div></div>' +
    '<div class="bins">' + BINS.map(function (b, i) { return '<button type="button" class="bin" style="--c:' + b.c + '" data-k="' + i + '"><span class="bi" aria-hidden="true">' + b.i + '</span><b>' + b.t + '</b><kbd>' + (i + 1) + '</kbd></button>'; }).join('') + '</div>' +
    '<div id="pfb" aria-live="polite"></div>';
  $$('.bin').forEach(function (b) { b.onclick = function () { sort(+b.getAttribute('data-k')); }; });
  R.keys = function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 3) sort(n - 1); };
  var card = $('#bcard'), belt = $('.belt');
  function next() {
    S.i++;
    if (S.i >= items.length) return end();
    var d = $$('#pdots i'); d.forEach(function (x, j) { x.className = j < S.i ? (S.res[j] ? 'ok' : 'bad') : (j === S.i ? 'cur' : ''); });
    card.className = 'belt-card'; card.style.opacity = '1';
    card.innerHTML = '<span class="mono" style="font-size:.7rem;font-weight:700;color:var(--mut)">MESSAGE ' + (S.i + 1) + ' / ' + items.length + '</span>' + esc(items[S.i].t);
    S.x = 0; S.busy = false; S.last = performance.now(); place();
    setL('think', pick(['Where does this go?', 'What do you think?', 'Quick, let’s sort!']), '#EEECFF');
    S.raf = requestAnimationFrame(loop);
  }
  function place() { var W = belt.clientWidth - card.offsetWidth - 50; card.style.transform = 'translateX(' + (S.x * Math.max(0, W)) + 'px)'; }
  function loop(now) {
    if (!card.isConnected || S.busy) return;
    var dt = Math.min(0.05, (now - S.last) / 1000); S.last = now;
    S.x += dt / S.T; place();
    if (S.x >= 1) { sort(-1); return; }
    S.raf = requestAnimationFrame(loop);
  }
  cleanup.push(function () { cancelAnimationFrame(S.raf); });
  function sort(k) {
    if (S.busy || S.i < 0 || S.i >= items.length) return; S.busy = true; cancelAnimationFrame(S.raf);
    var it = items[S.i], ok = k === it.k; S.res[S.i] = ok; if (ok) S.ok++;
    var pp = $('#pts'); if (pp) pp.textContent = (S.ok * 100) + ' pts';
    if (k >= 0) {
      var bin = $$('.bin')[k], br = bin.getBoundingClientRect(), cr = card.getBoundingClientRect();
      card.style.transition = 'transform .45s cubic-bezier(.5,0,.75,0), opacity .45s';
      card.style.transform = 'translate(' + (br.left + br.width / 2 - cr.width / 2 - belt.getBoundingClientRect().left) + 'px,' + (br.top - cr.top + 20) + 'px) scale(.3)';
      card.style.opacity = '0';
      bin.classList.remove('pop'); void bin.offsetWidth; bin.classList.add('pop');
    } else { card.style.transition = 'opacity .4s'; card.style.opacity = '0'; }
    if (ok) { sfx('ok'); setL('happy', pick(CHEERS), '#C9F2D2', 'jump'); } else { sfx('bad'); buzz(70); setL('oops', k < 0 ? 'We missed that one!' : 'Ups!', '#FFD6D3', 'shake'); }
    var B = BINS[it.k];
    $('#pfb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><span class="t">' + (ok ? '🎉 Correct: ' : (k < 0 ? '⏱ Too late. It goes in: ' : '💡 It goes in: ')) + B.i + ' ' + B.t + '</span><span class="w">' + esc(it.w) + '</span></div>';
    setTimeout(function () { card.style.transition = ''; if (card.isConnected) next(); }, reduce ? 300 : (ok ? 1700 : 2900));
  }
  function end() {
    var st = S.ok >= 9 ? 3 : (S.ok >= 6 ? 2 : (S.ok ? 1 : 0));
    finish(S.ok, items.length, S.ok * 100, { stars: st, sub: 'Sorted correctly: ' + S.ok + ' of ' + items.length + ' messages.', goal: 'For 3 ★ you need at least 9 correct.' });
  }
  setTimeout(next, 500);
}

/* =====================================================================
   END OF ROUND
   ===================================================================== */
function finish(correct, total, points, opt) {
  stopTimer(); R.keys = null; R.busy = true; opt = opt || {};
  if (window.ludStat) ludStat('hra-koniec/' + G.id);
  var st0 = $('.stage'); if (st0) st0.classList.remove('runmode');
  var id = G.id, stars = opt.stars != null ? opt.stars : (correct === total ? 3 : (correct / total >= 0.6 ? 2 : (correct > 0 ? 1 : 0)));
  var prevBest = save.best[id] || 0, prevStars = save.stars[id] || 0;
  save.best[id] = Math.max(prevBest, points); save.stars[id] = Math.max(prevStars, stars); store(STORE, save);
  var record = points > prevBest && prevBest > 0, badgeNew = stars === 3 && prevStars < 3;
  var gi = GAMES.indexOf(G), nx = GAMES[(gi + 1) % GAMES.length];
  if (G.aud === 'kids') { var kids = GAMES.filter(function (g) { return g.aud === 'kids'; }); var ki = kids.indexOf(G); nx = kids[ki + 1] || byId('vrchol'); }
  var ADV = ['vrchol', 'chyby', 'pexeso', 'riskuj', 'pas'], ai = ADV.indexOf(G.id);
  if (ai >= 0) nx = byId(ADV[ai + 1] || 'podvod');
  var titles = ['Try again!', 'Good start!', 'Great work!', 'Perfect!'];
  var sub = opt.sub ? opt.sub : G.type === 'senior' ? 'You tried ' + Object.keys(R.asked).length + ' ' + plural(Object.keys(R.asked).length, 'question', 'questions', 'questions') : (G.type === 'nauc' ? 'Ludko guessed ' + correct + ' of ' + total : 'Correct: ' + correct + ' of ' + total);
  $('#pdots').innerHTML = ''; $('#streak').hidden = true;
  var h = '<div class="end"><div class="bigstars" aria-label="' + stars + ' of 3 stars"><span>★</span><span>★</span><span>★</span></div>' +
    '<span class="tt">' + titles[stars] + '</span><span style="font-size:1.1rem;color:var(--ink2)">' + sub + '</span>' +
    '<span class="score"><span id="cnt">0</span> pts</span>' + (opt.goal && stars < 3 ? '<span class="note" style="font-size:.95rem">' + esc(opt.goal) + '</span>' : '') +
    (record ? '<span class="flag pop glow" style="animation-delay:1.1s">🏆 New record!</span>' : '') +
    (badgeNew ? '<span class="newbadge pop" style="animation-delay:1.3s"><span class="ico glow" style="background:' + G.light + '" aria-hidden="true">' + G.badgeIco + '</span>New badge: “' + esc(G.badge) + '”!</span>' : '') +
    '<div class="lesson slide" style="animation-delay:.8s"><b>💡 Remember: </b>' + esc(G.lesson) + '</div>' +
    '<div class="talk slide" style="animation-delay:1s"><b>💬 TALK ABOUT IT</b>' + esc(G.talk) + '</div>' +
    (TAHAK[G.id] ? '<a class="note slide" href="seniors.html" style="animation-delay:1.1s;font-weight:700;font-size:1rem">' + TAHAK[G.id] + '</a>' : '') +
    '<div class="endbtns"><button type="button" class="btn yel" id="again">↻ Play again</button>' +
    '<button type="button" class="btn" id="nextG">Next: ' + nx.emoji + ' ' + esc(nx.title) + ' →</button>' +
    '<button type="button" class="btn lil" id="share">📣 Challenge a friend</button></div></div>';
  $('#content').innerHTML = h;
  setL('star', stars === 3 ? 'You’re a star!' : (stars ? 'You’re doing great!' : 'Shall we try again?'), '#FFF3CF', 'jump');
  // stars one by one with sound
  $$('.bigstars span').forEach(function (s, i) {
    if (i < stars) setTimeout(function () { s.classList.add('on'); s.style.animationDelay = '0s'; sfx('star', i); if (i === stars - 1 && stars >= 2) { sfx('win'); confetti(stars === 3 ? 160 : 70); } }, reduce ? 0 : 350 + i * 330);
  });
  // points counter
  var cnt = $('#cnt'), t0 = performance.now(), dur = reduce ? 1 : 900;
  (function up(now) { var f = Math.min(1, (now - t0) / dur); cnt.textContent = Math.round(points * (1 - Math.pow(1 - f, 3))); if (f < 1 && cnt.isConnected) requestAnimationFrame(up); })(t0);
  $('#again').onclick = function () { sfx('pop'); start(G); };
  $('#nextG').onclick = function () { sfx('click'); go(nx.id); };
  $('#share').onclick = function () {
    var txt = 'I scored ' + points + ' points in “' + G.title + '” on AI Sanely. Can you beat me?', url = location.href.split('#')[0] + '#' + G.id, b = this;
    try {
      if (navigator.share) { navigator.share({ text: txt, url: url }).catch(function () {}); return; }
      navigator.clipboard.writeText(txt + ' ' + url).then(function () { b.textContent = '✓ Copied: send it on!'; }, function () {});
    } catch (e) {}
  };
  updStars(stars > prevStars);
  try { $('.stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) {}
  setTimeout(function () { var a = $('#again'); if (a) a.focus({ preventScroll: true }); }, 300);
  announce(titles[stars] + ' ' + sub + '. ' + points + ' points.');
  autoSpeak(titles[stars] + ' ' + sub + '. Remember: ' + G.lesson);
}

/* start */
updStars();
route();

