// ---------- Stickers: assets/stickers/<name>.webp (or .png), falls back to an emoji die-cut ----------
function STK(name, fb, cls = '') {
  return `<span class="stk ${cls}" data-stk="${name}"><img src="assets/stickers/${name}.webp" alt="" draggable="false" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace(/\.webp$/,'.png')}else{this.parentNode.classList.add('fb');this.remove()}"><em>${fb}</em></span>`;
}
// ---------- Posters: assets/posters/<id>.jpg, falls back to a drawn title card ----------
function POSTER(id, title, bg = '#2d4f73') {
  return `<figure class="poster" style="--pbg:${bg}"><img src="assets/posters/${id}.jpg" alt="${esc(title)}" loading="lazy" onerror="this.parentNode.classList.add('fb');this.remove()"><figcaption>${esc(title)}</figcaption></figure>`;
}

// ---------- Content (edit freely) ----------
const ROLES = [
  ['Volunteer', 'First one to show up, every time. Then you call it "labourer energy" yourself 😭🐈‍⬛'],
  ['Script writer', 'Half your texts are already scripts. I just edit them 😋🐈‍⬛'],
  ['Voice artist', 'Didn\'t do anything with those voice notes. Just listened. A lot of times 😔☝🏻'],
  ['Actor', 'Acting so good even "I can\'t lie even if I want to" sounds convincing lmao'],
  ['Leonardo DaVinci', 'You said it yourself. I fact checked. It\'s true 🤠🦯'],
  ['Singer', 'The classical kind. You know raags. I know exactly one, and that\'s bc of my migraine 😭'],
  ['Mandala artist', 'That thing spinning behind this whole site? Yeah. That\'s for you'],
  ['Selfie expert', '"Getting ready just to click my own pics" is an official hobby. Respect 💅'],
  ['Literature girlie', 'Godan to October Junction. I\'m still on the index 😭🐈‍⬛'],
  ['Shree Hari\'s devotee', 'Maybe that\'s why you\'re so calm. Sometimes 😼'],
  ['Raag doctor', 'Who sends a raag for someone\'s migraine? You. Ahir Bhairavi. I remember.'],
  ['Board survivor', 'Plan B was "I\'ll just do bhangra in the middle". You passed. Bhangra still pending'],
  ['Cat mom 🐈‍⬛', 'New role since Nov 2026. The most important one.'],
];


const STORY = [
  { d: '2 Aug 2025', t: 'The first wish', x: 'My 18th. You wished me.',
    b: [['her', 'Happy birthday topper ji'], ['me', 'Best birthday gift ever']] },
  { d: '17 Aug 2025', t: 'When things weren\'t okay at home', x: 'You stayed with me. Then smiled at one Sanskrit line.',
    b: [['her', 'I\'m your friend, aren\'t I'], ['her', 'I believe you can ❤'], ['me', 'Your text is enough']] },
  { d: '1 Sep 2025', t: 'Raag Ahir Bhairavi', x: 'Migraine medicine, prescribed by you.' },
  { d: '3 Sep 2025', t: '"Miss Allrounder" is born', x: 'Volunteer, script writer, voice artist, actor, Leonardo DaVinci…',
    b: [['me', 'Miss Allrounder'], ['her', 'say it again'], ['her', 'Miss!! wweooeee']] },
  { d: '4 Oct 2025', t: 'We met 🍦📚', x: 'Books and every single Arun flavour. Best day.', img: 'assets/books.jpg' },
  { d: '8 Oct 2025', t: 'Without even knowing', b: [['her', 'you lifted my mood without even knowing it']] },
  { d: '13 Feb 2026', t: 'Farewell, 3 tags', x: 'And your first ever "twin".',
    b: [['her', 'Yay twin !!!! 3 tags in one year'], ['her', 'someone protect my baby from evil eyes 😭']] },
  { d: 'Feb 2026', t: 'Boards', b: [['me', 'LHS = RHS, hence proved'], ['her', 'if nothing works I\'ll just do bhangra in the middle 😭']] },
  { d: 'May 2026', t: 'Official', b: [['me', 'Bestie?'], ['her', 'Aren\'t you?'], ['me', 'Best friends?'], ['her', 'Ya!?']] },
  { d: '1 Aug 2026', t: 'First wish. Again.', x: 'Two years. Doesn\'t feel like a coincidence ngl 😼',
    b: [['her', 'Happpiiee birthdayy soilesss 😼💅🏻'], ['me', 'be ready for the memes on your b\'day']] },
  { d: '11 Nov 2026', t: 'The cat finally arrived 🐈‍⬛', x: 'Two years of "I want a cat". Done.' },
  { d: '14 Dec 2026', t: 'Today', x: '17. And this site. You write what comes next, I\'ll edit it 😋🐈‍⬛' },
];

const FLAVOURS = [
  ['Chocolate', '#6b3f2a', 'May this year be just as rich. Money wise and every other wise 😋'],
  ['Butterscotch', '#e6a94a', 'Knees stay fine, dancing never stops 💃'],
  ['Oreo donut', '#5a3a2a', 'Not even ice cream. A donut. Arun\'s. The Oct 4 one. See? I remember 🐈‍⬛', 'donut'],
  ['Pastel blue (secret)', '#a8cbe8', 'Secret flavour: every time you laugh, my day gets made. That\'s it.'],
];

const BOOKS = [
  ['Godan', '#7a3b2e', 162, 'Premchand would be shook. Godan at this age? Topper fr.'],
  ['Gunaho ke Devta', '#2d4f73', 200, 'Didn\'t like how this one ends. Yours is gonna be better 🙏'],
  ['Ret ki Machli', '#c08a2e', 170, 'You say "I don\'t like every other thing". But you like these. Choosy queen 💅'],
  ['October Junction', '#4b3c7a', 190, 'We met in October. Coincidence? Yes. Cute coincidence tho 😔🥀'],
  ['Nirmala', '#3f6b4f', 150, 'Need more stories about girls as strong as you'],
  ['Your book', '', 210, 'Empty for now. One day you\'ll write it, the poems one. First reader is me, booking it rn 🤠🦯'],
];

const MEMES = [
  { top: 'Her house wifi', img: STK('phone', '📱', 'md').repeat(3), cap: '5 phones, 6 don\'t work', foot: 'source: you, 8 Sep' },
  { split: [['😌', 'Me: "Good night 🛌🏻"'], ['🌳', 'Her, at 11 PM: "Subhra🌳"']], top: 'Hindi + emoji = her', foot: 'shubh-ra-TREE. every single night.' },
  { top: 'Boards plan B', img: STK('bhangra', '🕺', 'md') + STK('exam', '📝', 'md'), cap: 'nothing works? bhangra', foot: 'paper: passed. bhangra: pending.' },
  { split: [['🙂', '"I recognise people really fast"'], ['💀', 'called me "digital kiddo" for a whole year']], top: 'Who am I?', foot: 'twin now tho. got promoted.' },
  { top: 'Me, for 2 years', img: STK('waiting', '🧍‍♂️', 'md') + STK('cat', '🐈‍⬛', 'md'), cap: 'hearing "I want a cat"', foot: 'Nov 2026: mission complete' },
  { split: [['🌞', 'Her: "You cannot hurt me cuz I never expected from you to be nice to me"'], ['🤔', 'Me: was that a compliment or a roast?']], top: 'Still haven\'t decided', foot: 'you said "in a good way". I believe you 😂🐈‍⬛' },
];

const PET_LINES = [
  'purrr… 🐈‍⬛', 'Happy kitty', 'Keep going, it\'s getting obsessed',
  'Finally someone obsessed with you ✨', 'Well. One more. Apart from the cat 😔🥀',
  'purrrrrrrrr', 'Tell it "Subhra🌳" too', 'Cat says "this girl is the best". Agreed.',
];

const PSST = [
  'psst… wanna know how many days this site took?',
  'Not as many as the years I\'ve… nvm. Some other day 😔🥀',
  'Well, when it\'d be good time to ask you out for a third time😭?',
  'or I\'ve to wait another decade to confess my feelings again?😔',
  'Happy birthday, Tripti. For real. 🐈‍⬛',
];

// ---------- Helpers ----------
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function burst(x, y, items = ['💛', '💙', '✨', '🐈‍⬛'], n = 14) {
  const fx = $('#fx');
  for (let i = 0; i < n; i++) {
    const p = el('span', 'p', items[i % items.length]);
    const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 140;
    p.style.left = x + 'px'; p.style.top = y + 'px';
    p.style.setProperty('--dx', Math.cos(a) * r + 'px');
    p.style.setProperty('--dy', Math.sin(a) * r - 60 + 'px');
    p.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
    fx.appendChild(p); setTimeout(() => p.remove(), 1700);
  }
}
const centerOf = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

// ---------- Gate + music ----------
document.body.classList.add('locked');
const bgm = $('#bgm'), musicBtn = $('#musicBtn');
// start buffering the song while she's still on the gate, so it starts right away
bgm.preload = 'auto'; try { bgm.load(); } catch (e) {}

// ---------- Sound effects (synthesised, no files) ----------
let AC = null, sfxBus = null;
function audioCtx() {
  if (!AC) {
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); sfxBus = AC.createGain(); sfxBus.gain.value = .55; sfxBus.connect(AC.destination); }
    catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume();
  return AC;
}
function tone(f, dur, type = 'sine', vol = .2, to = null, delay = 0) {
  if (!audioCtx()) return;
  const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + dur + .05);
}
function noise(dur, vol = .2, freq = 1200, q = .8, delay = 0, to = null) {
  if (!audioCtx()) return;
  const t = AC.currentTime + delay, n = Math.floor(AC.sampleRate * dur), buf = AC.createBuffer(1, n, AC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  src.buffer = buf; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(freq, t);
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(sfxBus); src.start(t); src.stop(t + dur + .05);
}
const SFX = {
  pop: () => tone(520, .09, 'triangle', .16, 900),
  tap: () => tone(760, .05, 'sine', .08, 520),
  plop: () => tone(320, .13, 'sine', .25, 110),
  boing: () => tone(170, .32, 'sine', .25, 560),
  sparkle: () => [0, 7, 12, 19, 24].forEach((st, i) => tone(880 * 2 ** (st / 12), .28, 'triangle', .06, null, i * .055)),
  chime: () => [0, 4, 7, 12].forEach((st, i) => tone(660 * 2 ** (st / 12), .5, 'sine', .1, null, i * .08)),
  whoosh: () => noise(.32, .22, 380, .7, 0, 2600),
  paper: () => noise(.16, .14, 3200, .5),
  blow: () => noise(.55, .32, 1100, .35, 0, 260),
  flip: () => { noise(.12, .16, 1900, .6); tone(420, .1, 'sine', .07, 720, .05); },
  shutter: () => { noise(.045, .35, 4200, .6); noise(.07, .3, 2400, .6, .08); },
  purr: () => { for (let i = 0; i < 7; i++) noise(.08, .16, 110, 1.4, i * .1); },
  tick: () => tone(1250, .03, 'square', .025),
  tada: () => { [0, 4, 7, 12, 16].forEach((st, i) => tone(523 * 2 ** (st / 12), .38, 'triangle', .12, null, i * .07)); noise(.7, .08, 5200, .3, .35); },
};

$('#openBtn').addEventListener('click', e => {
  audioCtx(); SFX.sparkle();
  burst(e.clientX, e.clientY, ['🎀', '💛', '💙', '✨'], 22);
  $('#gate').classList.add('gone');
  document.body.classList.remove('locked');
});

// ---------- Resume ----------
const chips = $('#chips'), chipNote = $('#chipNote');
ROLES.forEach(([name, note]) => {
  const c = el('button', 'chip', esc(name));
  c.addEventListener('click', () => {
    SFX.pop();
    chips.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
    c.classList.add('on'); chipNote.textContent = note;
  });
  chips.appendChild(c);
});

// ---------- Timeline ----------
STORY.forEach(s => {
  const t = el('div', 'tl reveal');
  let h = `<div class="tl-date">${esc(s.d)}</div><div class="tl-title">${esc(s.t)}</div>`;
  if (s.x) h += `<p class="tl-text">${esc(s.x)}</p>`;
  if (s.img) h += `<img class="tl-photo" src="${s.img}" alt="" loading="lazy">`;
  if (s.b) h += `<div class="bubbles">${s.b.map(([w, m]) => `<div class="bub ${w}"><small>${w === 'her' ? 'you' : 'me'}</small>${esc(m)}</div>`).join('')}</div>`;
  t.innerHTML = h; $('#timeline').appendChild(t);
});

// ---------- Ice cream ----------
const scoops = $('#scoops');
FLAVOURS.forEach(([name, col, msg, stk]) => {
  const b = el('button', 'flav', `<i style="background:${col}"></i>${esc(name)}`);
  b.addEventListener('click', () => {
    if (scoops.children.length >= 4 || scoops.querySelector('.donut')) scoops.innerHTML = '';
    let s;
    if (stk) { scoops.innerHTML = ''; s = el('div', 'scoop donut', STK(stk, '🍩', 'xl')); SFX.boing(); }
    else { s = el('div', 'scoop'); s.style.background = col; SFX.plop(); }
    scoops.appendChild(s);
    $('#scoopNote').textContent = msg;
    burst(...centerOf(s), stk ? ['🍩', '✨'] : ['🍦', '✨'], 6);
  });
  $('#flavours').appendChild(b);
});

// ---------- Books ----------
BOOKS.forEach(([title, col, h, msg]) => {
  const b = el('button', 'book' + (col ? '' : ' blank'), esc(title));
  if (col) b.style.background = col;
  b.style.height = h + 'px';
  b.addEventListener('click', () => {
    SFX.paper();
    document.querySelectorAll('.book').forEach(x => x.classList.remove('out'));
    b.classList.add('out'); $('#bookNote').textContent = msg;
  });
  $('#books').appendChild(b);
});

// ---------- Memes ----------
MEMES.forEach((m, mi) => {
  let h = `<div class="meme-top">${esc(m.top)}</div>`;
  if (m.img) h += `<div class="meme-img">${m.img}<span class="cap">${esc(m.cap)}</span></div>`;
  if (m.split) h += `<div class="meme-split">${m.split.map(([e, t], k) => `<div>${STK('meme' + mi + '-' + k, e, 'sm')}</div><div>${esc(t)}</div>`).join('')}</div>`;
  h += `<div class="meme-foot">${esc(m.foot)}</div>`;
  $('#memeGrid').appendChild(el('div', 'meme', h));
});

// ---------- Cat ----------
let pets = 0;
$('#petCat').addEventListener('click', e => {
  pets++; pets % 3 === 1 ? SFX.purr() : SFX.pop();
  const c = $('#petCat'); c.classList.remove('purr'); void c.offsetWidth; c.classList.add('purr');
  $('#petNote').innerHTML = `pets: ${pets}<br>${esc(PET_LINES[(pets - 1) % PET_LINES.length])}`;
  burst(e.clientX || centerOf(c)[0], e.clientY || centerOf(c)[1], ['💛', '🐾', '💙'], 8);
});

// ---------- Candles: 5 big ones, each its own colour ----------
const CANDLE_COLS = ['#f4a7b9', '#f2b84b', '#8fb8dc', '#b9a8ec', '#8fd1a6'];
const CANDLE_COUNT = CANDLE_COLS.length;
let lit = CANDLE_COUNT;
const candleLeft = $('#candleLeft');
function paintLeft() { candleLeft.textContent = lit ? `${lit} left${lit === CANDLE_COUNT ? ' · tap the flames' : ''}` : 'all out 🎉'; }
function blowOut(c) {
  if (!c || c.classList.contains('out')) return;
  c.classList.add('out'); lit--; SFX.blow(); paintLeft();
  if (lit === 0) {
    stopMic();
    setTimeout(() => {
      $('#wish').hidden = false; SFX.tada();
      const [x, y] = centerOf($('.cake'));
      burst(x, y, ['🎉', '💛', '💙', '✨', '🐈‍⬛', '🎂'], 40);
    }, 450);
  }
}
CANDLE_COLS.forEach((col, i) => {
  const c = el('div', 'candle'); c.style.setProperty('--cc', col); c.style.setProperty('--d', (i * -.13) + 's');
  const b = el('button'); b.setAttribute('aria-label', 'candle ' + (i + 1));
  b.addEventListener('click', () => blowOut(c));
  c.appendChild(b); $('#candles').appendChild(c);
});
paintLeft();
// optional: actually blow into the phone mic
// Phones filter "noise" by default, and blowing IS noise, so those filters are switched off.
// Detection listens for the low rumble wind makes on a mic, compared with the room's normal level.
let micStream = null, micRaf = 0, micSink = null;
const blowBtn = $('#blowBtn');
const BLOW_LABEL = '🎤 or actually blow into your phone';
function stopMic() {
  cancelAnimationFrame(micRaf);
  if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
  if (micSink) { try { micSink.disconnect(); } catch (e) {} micSink = null; }
  blowBtn.classList.remove('on'); blowBtn.style.setProperty('--lvl', 0);
  $('#cake').style.setProperty('--wind', 0);
  if (lit) blowBtn.textContent = BLOW_LABEL; else blowBtn.hidden = true;
}
async function getMic() {
  const raw = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
  try { return await navigator.mediaDevices.getUserMedia({ audio: raw }); }
  catch (e) { if (e.name === 'NotAllowedError' || e.name === 'SecurityError') throw e; return navigator.mediaDevices.getUserMedia({ audio: true }); }
}
blowBtn.addEventListener('click', async () => {
  if (micStream) { stopMic(); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { blowBtn.textContent = 'mic only works on the real link 😭 tapping works tho'; return; }
  const ctx = audioCtx();
  blowBtn.textContent = '🎤 asking for the mic…';
  try {
    micStream = await getMic();
    if (ctx.state !== 'running') { try { await ctx.resume(); } catch (e) {} }
    const an = ctx.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = .2;
    const src = ctx.createMediaStreamSource(micStream);
    // some browsers only run an analyser that leads somewhere, so feed it into a silent output
    micSink = ctx.createGain(); micSink.gain.value = 0;
    src.connect(an); an.connect(micSink); micSink.connect(ctx.destination);
    const freq = new Uint8Array(an.frequencyBinCount), wave = new Uint8Array(an.fftSize);
    const hzPerBin = ctx.sampleRate / an.fftSize, lowBins = Math.max(4, Math.round(1500 / hzPerBin));
    let base = null, frames = 0, hot = 0, cool = 0;
    blowBtn.classList.add('on'); blowBtn.innerHTML = '🌬️ blow at the screen! <small>(tap to stop)</small><i class="mic-meter"><b></b></i>';
    const loop = () => {
      if (!micStream) return;
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
      an.getByteFrequencyData(freq); an.getByteTimeDomainData(wave);
      let low = 0; for (let i = 1; i <= lowBins; i++) low += freq[i]; low /= lowBins;
      let sum = 0; for (const v of wave) sum += ((v - 128) / 128) ** 2;
      const rms = Math.sqrt(sum / wave.length);
      frames++;
      if (base === null) base = low;
      // learn the room's normal level for the first ~half second, then only while quiet
      if (frames < 30 || low < base + 12) base += (low - base) * (frames < 30 ? .2 : .02);
      const over = low - base;
      const level = Math.max(0, Math.min(1, over / 60, rms * 6));
      blowBtn.style.setProperty('--lvl', level.toFixed(2));
      $('#cake').style.setProperty('--wind', Math.min(1, level * 1.4).toFixed(2));
      const blowing = frames > 30 && ((over > 28 && low > 70) || rms > .12);
      hot = blowing ? hot + 1 : Math.max(0, hot - 2);
      if (cool > 0) cool--;
      else if (hot >= 6) { blowOut([...document.querySelectorAll('.candle:not(.out)')][0]); hot = 0; cool = 30; }
      micRaf = requestAnimationFrame(loop);
    };
    loop();
  } catch (e) {
    micStream = null;
    blowBtn.textContent = e && e.name === 'NotAllowedError' ? 'mic blocked 😭 allow it in settings, or just tap' : 'mic didn\'t work 😭 tapping works tho';
  }
});

// ---------- Easter egg ----------
let psst = 0;
$('#tinyCat').addEventListener('click', e => {
  const p = $('#psst'); p.hidden = false;
  p.textContent = PSST[Math.min(psst++, PSST.length - 1)];
  p.classList.remove('in'); void p.offsetWidth; p.classList.add('in');
  $('#catHint').classList.add('gone'); $('#tinyCat').classList.add('tapped');
  $('#tapMore').hidden = psst >= PSST.length;          // keep nudging until the last line
  SFX.purr(); burst(e.clientX, e.clientY, ['💛', '🐈‍⬛', '✨'], 8);
});

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(r => io.observe(r));

// =====================================================================
// v3: tracks, shared player, stickers, posters, favourites bento
// =====================================================================
const TRACKS = [
  { src: 'assets/voice/track1.m4a', title: '10:10 AM', sub: 'Dec 6, 2026', cover: 'assets/wrapped/red-sq.jpg', tint: '#f2b84b', plays: '∞ plays' },
  { src: 'assets/voice/track2.m4a', title: 'Poetry, Vol. 1', sub: 'Aug 4, 2025', cover: 'assets/wrapped/purple-sq.jpg', tint: '#8fb8dc', plays: '147 plays' },
  { src: 'assets/voice/track4.m4a', title: 'Fit Check', sub: 'Feb 13, 2026', cover: 'assets/wrapped/fit-sq.jpg', tint: '#f7a8a0', plays: '89 plays' },
  { src: 'assets/voice/track3.m4a', title: 'Night Before Maths', sub: 'Feb 16, 2026', cover: 'assets/wrapped/white-sq.jpg', tint: '#9ac7a5', plays: '64 plays' },
  { src: 'assets/voice/track5.m4a', title: 'Aien??', sub: 'May 10, 2026', cover: 'assets/wrapped/hills-sq.jpg', tint: '#c9b8f0', plays: '41 plays' },
];
const ARTIST = 'Tripti';
const ARTIST_PHOTO = 'assets/wrapped/artist.jpg';

// Drop photos into assets/photos/ with these names. Missing ones show a placeholder.
const PHOTOS = [
  { src: 'assets/photos/1.jpg', cap: '', back: 'the hand-on-cheek smile. instant favourite 🫠' },
  { src: 'assets/photos/2.jpg', cap: '', back: 'white collar, side eye, unbothered. NGA behaviour, certified' },
  { src: 'assets/photos/7.jpg', cap: '', back: 'eyes closed, still serving. how 😭' },
  { src: 'assets/photos/8.jpg', cap: '', back: 'saree era. the purple one. say less 💜' },
  { src: 'assets/photos/9.jpg', cap: '', back: 'white saree, soft vibes, zero effort (lie)' },
  { src: 'assets/photos/10.jpg', cap: '', back: 'the "hmm let me think" pose. classic NGA 🤭' },
];

// ---------- Audio: one element per song (voice notes + Guzarish) ----------
const SRC = {};                                      // key -> file
TRACKS.forEach((t, i) => SRC['t' + i] = t.src);
SRC.guz = 'assets/guzarish.mp3';
const AUDIO = {};                                    // key -> Audio
let nowKey = null, nowIdx = -1;
const curEl = () => nowKey ? AUDIO[nowKey] : null;
// small facade so wrapped.js can ask "is something playing?" / pause it
const player = { get paused() { const a = curEl(); return !a || a.paused; }, pause() { const a = curEl(); if (a) a.pause(); } };
function audioFor(key, preload = 'metadata') {
  let a = AUDIO[key];
  if (!a) {
    a = new Audio(); a.preload = preload; a.src = SRC[key]; AUDIO[key] = a;
    const nodes = sel => document.querySelectorAll(`${sel}[data-audio="${key}"]`);
    a.addEventListener('play', () => { syncAudioUI(); duckBgm(true); });
    ['pause', 'ended'].forEach(ev => a.addEventListener(ev, () => { syncAudioUI(); nodes('').forEach(n => n.classList.remove('buffering')); if (!Object.values(AUDIO).some(x => !x.paused)) duckBgm(false); }));
    a.addEventListener('ended', () => { nodes('').forEach(n => n.querySelectorAll('.ring').forEach(r => r.style.strokeDashoffset = 100)); });
    a.addEventListener('waiting', () => nodes('').forEach(n => n.classList.add('buffering')));
    a.addEventListener('playing', () => nodes('').forEach(n => n.classList.remove('buffering')));
    a.addEventListener('timeupdate', () => {
      const p = a.duration ? a.currentTime / a.duration : 0;
      document.querySelectorAll(`[data-audio="${key}"] .ring`).forEach(r => r.style.strokeDashoffset = 100 - p * 100);
      nodes('.ptime').forEach(t => t.textContent = `${fmt(a.currentTime)} / ${fmt(a.duration)}`);
    });
    a.addEventListener('error', () => nodes('.ptime').forEach(t => t.textContent = 'file missing 😔'));
  } else if (preload === 'auto' && a.preload !== 'auto') { a.preload = 'auto'; }
  return a;
}
const ICON_PLAY = '<path d="M18 14.5 L34 24 L18 33.5Z"/>';
const ICON_PAUSE = '<rect x="16" y="14" width="5.5" height="20" rx="2"/><rect x="26.5" y="14" width="5.5" height="20" rx="2"/>';
// big round button with a progress ring
const PBTN = (key, cls = '') => `<span class="pbtn ${cls}" data-audio="${key}" role="button" aria-label="Play">
  <svg viewBox="0 0 48 48"><circle class="ring-bg" cx="24" cy="24" r="22"/><circle class="ring" cx="24" cy="24" r="22" pathLength="100"/>
  <g class="ic-play">${ICON_PLAY}</g><g class="ic-pause">${ICON_PAUSE}</g></svg></span>`;
// animated waveform
const WAVE = (key, n = 28) => `<span class="wave" data-audio="${key}">${Array.from({ length: n }, (_, i) =>
  `<i style="--h:${(25 + Math.abs(Math.sin(i * 1.7) * 60) + (i % 3) * 5).toFixed(0)}%;animation-delay:${(-i * 0.07).toFixed(2)}s"></i>`).join('')}</span>`;
const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';

function playKey(key) {
  const a = audioFor(key);
  if (nowKey === key && !a.paused) { a.pause(); return; }
  if (nowKey && nowKey !== key) AUDIO[nowKey].pause();
  nowKey = key; nowIdx = key[0] === 't' ? +key.slice(1) : -1;
  if (a.readyState < 3) document.querySelectorAll(`[data-audio="${key}"]`).forEach(n => n.classList.add('buffering'));
  a.play().catch(() => {});
  syncAudioUI();
}
const playTrack = i => playKey('t' + i);
function syncAudioUI() {
  document.querySelectorAll('[data-audio]').forEach(n => {
    const a = AUDIO[n.dataset.audio];
    const on = !!a && !a.paused;
    n.classList.toggle('playing', on);
    n.classList.toggle('loaded', n.dataset.audio === nowKey);
  });
}
// any element with data-audio (except passive displays) toggles play
document.addEventListener('click', e => {
  const b = e.target.closest('.pbtn,[data-audio-toggle]'); if (!b) return;
  e.stopPropagation(); playKey(b.dataset.audio || b.dataset.audioToggle);
}, true);

// page tracklist
TRACKS.forEach((t, i) => {
  const r = el('div', 'track', `<span class="tr-n">${i + 1}</span>
    <span class="tr-art" style="--tint:${t.tint}"><img src="${t.cover}" alt=""></span>
    <span class="tr-t"><b>${esc(t.title)}</b><small>${esc(ARTIST)} · ${esc(t.sub)}</small>${WAVE('t' + i, 22)}</span>
    ${PBTN('t' + i)}<span class="ptime" data-audio="t${i}"></span>`);
  r.dataset.audio = 't' + i;
  r.setAttribute('data-audio-toggle', 't' + i);
  $('#tracklist').appendChild(r);
});

// ---------- Favourites: show the actual thing ----------
// poster rows loop on their own, fading out at the edges
const MARQUEE = (...posters) => `<div class="poster-row marquee" style="--mqd:${posters.length * 5}s"><div class="mq-track">${posters.join('')}<span class="mq-copy" aria-hidden="true">${posters.join('')}</span></div></div>`;
const FAV_TILES = [
  { cls: 'f-colour wide', label: 'Colours', note: 'that\'s why this whole site looks like this', html: `
      <div class="swatches"><div class="sw" style="--c:#bcd7ee"><b>Pastel blue</b><small>#BCD7EE</small></div>
      <div class="sw" style="--c:#f2b84b"><b>Amber</b><small>#F2B84B</small></div></div>` },
  { cls: 'f-song', label: 'Song', note: 'the Ghajini one', html: `
      <div class="vinyl" data-audio="guz"><div class="vinyl-disc"></div><div class="vinyl-sleeve"><img src="assets/guzarish.jpg" alt="Guzarish cover" onload="this.parentNode.classList.add('has-cover')" onerror="this.remove()"><span>Guzarish</span></div></div>
      <div class="mini"><span class="mini-t"><b>Guzarish</b><small>Ghajini</small></span>${PBTN('guz', 'sm')}</div>
      <span class="ptime" data-audio="guz"></span>` },
  { cls: 'f-ice', label: 'Ice cream', note: 'and Arun\'s Oreo donut. Oct 4.', html: `
      <div class="cones"><div class="cone2" style="--s:#6b3f2a"><i></i><b></b><span>Chocolate</span></div><div class="cone2" style="--s:#e6a94a"><i></i><b></b><span>Butterscotch</span></div><div class="cone2 donut">${STK('donut', '🍩', 'big')}<span>Oreo donut</span></div></div>` },
  { cls: 'f-place wide', label: 'Place', note: 'Rishikesh. Lush green + spiritual, exactly your type 🌿', html: `
      <div class="scene"><div class="sun"></div><div class="m m3"></div><div class="m m2"></div><div class="temple"></div><div class="m m1"></div><div class="mist"></div>
      <img class="scene-photo" src="assets/rishikesh.jpg" alt="Rishikesh" loading="lazy" onerror="this.remove()"><span class="scene-tag">📍 Rishikesh</span></div>` },
  { cls: 'f-posters wide', label: 'Movies', note: 'comfort movies, on loop', html: `${MARQUEE(POSTER('vivah', 'Vivah', '#a3362b'), POSTER('malamaal-weekly', 'Malamaal Weekly', '#c9861a'), POSTER('harry-potter', 'Harry Potter', '#1f2a44'), POSTER('bhool-bhulaiyaa', 'Bhool Bhulaiyaa', '#3b2a1a'))}` },
  { cls: 'f-posters', label: 'Cartoons', note: 'classics only', html: `${MARQUEE(POSTER('chhota-bheem', 'Chhota Bheem', '#e07a1f'), POSTER('krish-trish-baltiboy', 'Krish Trish & Baltiboy', '#3f7a3a'), POSTER('roll-no-21', 'Roll No. 21', '#2c5fa8'))}` },
  { cls: 'f-posters', label: 'Series', note: 'and Bhabhiji lmao', html: `${MARQUEE(POSTER('tvd', 'The Vampire Diaries', '#2b1d1d'), POSTER('stranger-things', 'Stranger Things', '#7a1010'), POSTER('bhabhiji', 'Bhabhiji Ghar Par Hai', '#b5432b'))}` },
  { cls: 'f-hobby wide', label: 'Hobbies', note: 'topper in all three', html: `
      <div class="hob">
        <div class="hob-i">${STK('mic', '🎤', 'big')}<small>Singing</small></div>
        <div class="hob-i"><svg class="hob-mandala" viewBox="0 0 200 200"><use href="#mandala"/></svg><small>Mandala</small></div>
        <button class="selfie" aria-label="Take a selfie"><span class="cam"><img src="assets/real/selfie.jpg" alt=""><i class="flash"></i><b class="rec">● SELFIE</b></span><span class="shutter"></span><small>Selfies (tap)</small></button>
      </div>` },
];
FAV_TILES.forEach(t => {
  $('#favGrid').appendChild(el('div', 'ftile ' + t.cls, `<div class="ft-label">${esc(t.label)}</div>${t.html}<div class="ft-note">${esc(t.note)}</div>`));
});
document.querySelectorAll('.selfie').forEach(b => b.addEventListener('click', () => {
  SFX.shutter();
  b.classList.remove('snap'); void b.offsetWidth; b.classList.add('snap');
}));
document.querySelectorAll('.vinyl').forEach(v => v.addEventListener('click', () => playKey('guz')));

// ---------- Photo dump: a messy pile. Swipe the top one away, tap to flip ----------
const BACKS = [
  'personality no. 1 of 13',
  'the getting-ready paid off 💅',
  'ok this one is my fav. don\'t tell the others',
  'camera: 📸  her: "one more"',
  'NGA behaviour, certified',
  'if this isn\'t a poster idk what is',
];
const TAPES = ['#f7c9c0cc', '#bcd7eecc', '#f2b84bbb', '#d9d0f5cc', '#cfe9d6cc'];
const pile = $('#pile');
let deck = [], pileSpread = false;
PHOTOS.forEach((p, i) => {
  const c = el('div', 'pc');
  c.style.setProperty('--rot', ((i % 2 ? 1 : -1) * (2 + Math.random() * 6)).toFixed(1) + 'deg');
  c.style.setProperty('--tape', TAPES[i % TAPES.length]);
  c.innerHTML = `<div class="pc-in"><div class="pc-face pc-front"><span class="tape"></span><div class="pc-img"></div><div class="pc-cap">${esc(p.cap || '')}</div></div>
    <div class="pc-face pc-back"><p>${esc(p.back || BACKS[i % BACKS.length])}</p><small>${i + 1} / ${PHOTOS.length}</small></div></div>`;
  const img = new Image(); img.alt = p.cap || ''; img.draggable = false;
  img.onerror = () => img.replaceWith(el('div', 'ph', '📷<br>photo coming soon'));
  img.src = p.src; c.querySelector('.pc-img').appendChild(img);
  pile.appendChild(c); deck.push(c);
});
function layoutPile() {
  deck.forEach((c, k) => {
    c.style.zIndex = deck.length - k; c.style.setProperty('--k', Math.min(k, 4));
    c.classList.toggle('top', k === 0);
  });
  const top = deck[0]; if (top && !top.classList.contains('dev')) setTimeout(() => top.classList.add('dev'), 120);
}
let seen = 1;
function paintCount() { $('#pileCount').textContent = `${((seen - 1) % PHOTOS.length) + 1} / ${PHOTOS.length}`; }
layoutPile(); paintCount();
let pd = null;
pile.addEventListener('pointerdown', e => {
  const c = e.target.closest('.pc'); if (!c) return;
  audioCtx();
  if (pileSpread) { pd = { c, x: e.clientX, y: e.clientY, spread: true }; return; }
  if (c !== deck[0]) return;
  pd = { c, x: e.clientX, y: e.clientY, t: performance.now() }; c.classList.add('drag');
  try { pile.setPointerCapture(e.pointerId); } catch (err) {}
});
pile.addEventListener('pointermove', e => {
  if (!pd || pd.spread) return;
  const dx = e.clientX - pd.x, dy = e.clientY - pd.y;
  pd.c.style.translate = `${dx}px ${dy}px`; pd.c.style.rotate = (dx / 14).toFixed(1) + 'deg';
});
function endPile(e) {
  if (!pd) return;
  const { c } = pd, dx = e.clientX - pd.x, dy = e.clientY - pd.y, d = Math.hypot(dx, dy);
  if (pd.spread) { if (d < 10) { c.classList.toggle('flipped'); SFX.flip(); } pd = null; return; }
  c.classList.remove('drag');
  const fast = d / Math.max(1, performance.now() - pd.t) > .6;
  if (d < 10) { c.style.translate = c.style.rotate = ''; c.classList.toggle('flipped'); SFX.flip(); }
  else if (d > 90 || (fast && d > 30)) {
    const k = 900 / Math.max(d, 1);
    c.classList.add('fling'); c.style.translate = `${dx * k}px ${dy * k}px`; c.style.rotate = (dx > 0 ? 40 : -40) + 'deg'; SFX.whoosh();
    deck.push(deck.shift()); seen++;
    setTimeout(() => {
      c.classList.remove('fling', 'flipped'); c.classList.add('return'); c.style.translate = c.style.rotate = '';
      layoutPile(); paintCount();
      setTimeout(() => c.classList.remove('return'), 450);
    }, 380);
  } else { c.style.translate = c.style.rotate = ''; }
  pd = null;
}
pile.addEventListener('pointerup', endPile);
pile.addEventListener('pointercancel', e => { if (pd && !pd.spread) { pd.c.classList.remove('drag'); pd.c.style.translate = pd.c.style.rotate = ''; } pd = null; });
$('#spreadBtn').addEventListener('click', () => {
  pileSpread = !pileSpread; SFX.whoosh();
  pile.classList.toggle('spread', pileSpread);
  deck.forEach(c => c.classList.add('dev'));
  $('#spreadBtn').textContent = pileSpread ? '🗂️ stack them back' : '🗂️ spread them all out';
  $('#pileHint').hidden = pileSpread;
});

// ---------- little extras ----------
$('.hero-photo').addEventListener('click', e => { SFX.boing(); burst(e.clientX, e.clientY, ['💛', '✨', '🎀', '🐈‍⬛'], 12); });
$('.stamp').addEventListener('click', e => { SFX.pop(); const s = e.currentTarget; s.classList.remove('thunk'); void s.offsetWidth; s.classList.add('thunk'); });
// game iframe: keep it as tall as the board needs
const gameFrame = $('#gameFrame');
function fitGame() { if (gameFrame) gameFrame.style.height = Math.round(Math.min(gameFrame.clientWidth * .98, 560) + 160) + 'px'; }
fitGame(); addEventListener('resize', fitGame);

// ---------- Background song: plays throughout, ducks under voice notes / Guzarish ----------
// Song: "Symphonia IX" by Current Joys → assets/song.mp3
const nowPill = $('#nowPlaying');
const BGM_VOL = .55, DUCK_VOL = .12;
let bgmGain = null, fadeRaf = 0, ducked = false, userMuted = false;
// On the hosted site the song goes through Web Audio so its volume can change on iPhones too
function routeBgm() {
  if (bgmGain || !/^https?:$/.test(location.protocol) || !audioCtx()) return;
  try { const src = AC.createMediaElementSource(bgm); bgmGain = AC.createGain(); bgmGain.gain.value = 0; src.connect(bgmGain); bgmGain.connect(AC.destination); bgm.volume = 1; }
  catch (e) { bgmGain = null; }
}
function bgmTo(v, ms = 600, then) {
  if (bgmGain) {
    const t = AC.currentTime, g = bgmGain.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + ms / 1000);
    if (then) setTimeout(then, ms);
    return;
  }
  cancelAnimationFrame(fadeRaf);
  const from = bgm.volume, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / ms); bgm.volume = from + (v - from) * p; if (p < 1) fadeRaf = requestAnimationFrame(step); else then && then(); };
  fadeRaf = requestAnimationFrame(step);
}
const bgmLevel = () => ducked ? DUCK_VOL : BGM_VOL;
function duckBgm(on) { ducked = on; if (!bgm.paused) bgmTo(bgmLevel(), on ? 350 : 1000); }
function showPill(ms) { nowPill.classList.add('show'); clearTimeout(showPill.t); showPill.t = setTimeout(() => nowPill.classList.remove('show'), ms); }
function startBgm() {
  routeBgm();
  if (!bgmGain) bgm.volume = .08;
  bgm.play().then(() => {
    musicBtn.hidden = false; musicBtn.classList.add('playing'); bgmTo(bgmLevel(), 500);
    showPill(5000);
    // warm up Guzarish + the #1 voice note so they start instantly later
    setTimeout(() => { audioFor('guz', 'auto'); audioFor('t0', 'auto'); TRACKS.forEach((_, i) => audioFor('t' + i)); }, 2500);
  }).catch(() => { musicBtn.hidden = false; });
}
$('#openBtn').addEventListener('click', startBgm);
musicBtn.addEventListener('click', () => {
  audioCtx();
  if (bgm.paused) {
    userMuted = false; routeBgm();
    bgm.play().then(() => { musicBtn.classList.add('playing'); bgmTo(bgmLevel(), 500); showPill(3000); }).catch(() => {});
  } else {
    userMuted = true; musicBtn.classList.remove('playing');
    bgmTo(0, 300, () => bgm.pause());
  }
});
let bgmHidden = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (!bgm.paused) { bgmHidden = true; bgm.pause(); } if (!player.paused) player.pause(); }
  else if (bgmHidden) { bgmHidden = false; audioCtx(); bgm.play().catch(() => {}); }
});

// ---------- Window quote: words appear one by one, tap the glass to see her reflection ----------
{
  const q = $('#wquote');
  q.innerHTML = q.textContent.trim().split(/\s+/).map((w, i) => `<span style="--i:${i}">${esc(w)}</span>`).join(' ');
  const qio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { q.classList.add('show'); qio.disconnect(); } }), { threshold: .2 });
  qio.observe(q);
  $('#win').addEventListener('click', e => {
    const w = e.currentTarget; w.classList.toggle('lit');
    if (w.classList.contains('lit')) { SFX.sparkle(); burst(e.clientX, e.clientY, ['✨', '💛', '🪟'], 10); $('#winHint').textContent = "there. now it's not blank anymore"; }
    else { SFX.tap(); $('#winHint').textContent = 'tap the window'; }
  });
}

// ---------- Letter: a sealed envelope, then the words get "written" as she reads ----------
{
  const env = $('#env'), box = $('#letterBox');
  const inkIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('ink'); inkIO.unobserve(e.target);
    if (e.target.classList.contains('sign')) setTimeout(() => SFX.tap(), 600);
  }), { threshold: .3 });
  env.addEventListener('click', e => {
    if (env.classList.contains('open')) return;
    env.classList.add('open'); SFX.paper(); setTimeout(SFX.sparkle, 450);
    burst(e.clientX, e.clientY, ['💌', '💛', '✨', '🐈‍⬛'], 12);
    setTimeout(() => {
      $('#envWrap').classList.add('gone');
      box.classList.remove('sealed'); box.classList.add('unfold');
      box.querySelectorAll('p').forEach(p => { p.classList.add('ink-wait'); inkIO.observe(p); });
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1300);
  });
  const sk = $('#sk');
  sk.addEventListener('click', e => { SFX.chime(); burst(e.clientX, e.clientY, ['💛', '💙', '✨', '🫶🏻'], 18); sk.classList.remove('beat'); void sk.offsetWidth; sk.classList.add('beat'); });
}

// ---------- Postcards from the hills: swipe the row, tap a card to flip it ----------
{
  const CARDS = [
    { img: 'assets/postcards/1.jpg', front: 'sky ✓ mountains ✓ her ✓', back: 'The sky really said "let me match her vibe" today 🌤️', stamp: '⛰️' },
    { img: 'assets/postcards/2.jpg', front: 'balcony with a view', back: 'Red railing, red outfit. Coordinated with the whole planet?? 🙂‍↕️', stamp: '🌿' },
    { img: 'assets/postcards/3.jpg', front: 'waterfall, but make it a backdrop', back: 'Waterfall: 1. NGA: ∞. The waterfall lost, sorry waterfall 💧', stamp: '💧' },
    { img: 'assets/postcards/4.jpg', front: 'main character exit 🕶️', back: 'Walking away from the jeep like a movie scene. Where\'s my director credit', stamp: '🕶️' },
    { img: 'assets/postcards/5.jpg', front: 'tea garden posing', back: 'Even the tea gardens got up early to pose with you 🍃', stamp: '🍃' },
    { img: 'assets/postcards/6.jpg', front: 'round 2, still undefeated', back: 'Second waterfall. Same result. Wish I was there to click these 🥲', stamp: '📮' },
  ];
  const row = document.getElementById('pcards');
  const track = el('div', 'pc-track'); row.appendChild(track);
  // two copies back to back so the slide loops without a seam
  [...CARDS, ...CARDS].forEach((c, k) => {
    const i = k % CARDS.length;
    const b = el('button', 'pcard');
    b.style.setProperty('--r', ((i % 2 ? 1 : -1) * (1.5 + (i % 3))).toFixed(1) + 'deg');
    b.setAttribute('aria-label', 'Postcard ' + (i + 1));
    b.innerHTML = `<span class="pcard-in">
      <span class="pcard-face pcard-front"><img src="${c.img}" alt="" loading="lazy"><span class="pc-stamp">${c.stamp}<small>17</small></span><span class="pc-mark">NGA · 2026</span><span class="pc-cap">${esc(c.front)}</span></span>
      <span class="pcard-face pcard-back"><span class="pcb-note">${esc(c.back)}</span><span class="pcb-addr"><b>To:</b> NGA 🐈‍⬛<br>the hills, wherever she is<br><i>from: Soilesh-The baddie</i></span><span class="pc-stamp">${c.stamp}<small>17</small></span><span class="pcb-n">${i + 1} / ${CARDS.length}</span></span>
    </span>`;
    if (k >= CARDS.length) b.setAttribute('aria-hidden', 'true');
    b.addEventListener('click', () => {
      b.classList.toggle('flip'); SFX.flip();
      holdFor(2500);   // a short breather to read the back, then it slides on
      document.getElementById('pcardsHint').classList.add('gone');
    });
    track.appendChild(b);
  });

  // Endless slide that she can also swipe/drag by hand. It scrolls the row itself,
  // and jumps back by one copy's width at either end so there's never a seam.
  let holdUntil = 0, touching = false, last = 0, carry = 0;
  const SPEED = 28;                                   // px per second
  function holdFor(ms) { holdUntil = Math.max(holdUntil, performance.now() + ms); }
  const half = () => track.scrollWidth / 2;
  function wrap() {
    const h = half();
    if (row.scrollLeft >= h) row.scrollLeft -= h;
    else if (row.scrollLeft <= 0) row.scrollLeft += h;
  }
  function tick(t) {
    const dt = Math.min(64, t - (last || t)); last = t;
    if (!touching && t > holdUntil && !document.hidden) {
      carry += SPEED * dt / 1000;
      const step = Math.floor(carry);
      if (step) { row.scrollLeft += step; carry -= step; }
    }
    wrap();
    requestAnimationFrame(tick);
  }
  row.scrollLeft = 1; requestAnimationFrame(tick);
  // touch: native swipe; pause while the finger is down and a moment after
  row.addEventListener('touchstart', () => { touching = true; }, { passive: true });
  row.addEventListener('touchend', () => { touching = false; holdFor(1500); }, { passive: true });
  row.addEventListener('wheel', () => holdFor(1500), { passive: true });
  row.addEventListener('mouseenter', () => { touching = true; });
  row.addEventListener('mouseleave', () => { touching = false; });
  // mouse: drag to scroll (a real drag doesn't count as a tap)
  let drag = null, eatClick = false;
  row.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') drag = { x: e.clientX, moved: 0 }; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x; drag.x = e.clientX; drag.moved += Math.abs(dx);
    row.scrollLeft -= dx; wrap();
  });
  addEventListener('pointerup', () => {
    if (drag && drag.moved > 6) { holdFor(1500); eatClick = true; setTimeout(() => { eatClick = false; }, 0); }
    drag = null;
  });
  row.addEventListener('click', e => { if (eatClick) { e.stopPropagation(); e.preventDefault(); } }, true);
}

// ---------- Peekaboo: her face peeks in from the side, tap to send it away ----------
{
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const pk = e.target.querySelector('.peek');
    setTimeout(() => { pk.classList.add('in'); SFX.pop(); }, 900);
    io.unobserve(e.target);
  }), { threshold: .35 });
  document.querySelectorAll('.peek').forEach(pk => {
    io.observe(pk.parentElement);
    pk.addEventListener('click', e => {
      SFX.boing(); burst(e.clientX, e.clientY, ['💛', '✨', '😼'], 10);
      pk.classList.remove('in'); pk.classList.add('bye');
    });
  });
}
