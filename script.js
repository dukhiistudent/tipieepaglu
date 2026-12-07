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
  { d: '2 Aug 2025', t: 'The first wish', x: 'My 18th. You wished me before anyone else.',
    b: [['her', 'Happy birthday topper ji'], ['me', 'Best birthday gift ever']] },
  { d: '17 Aug 2025', t: 'When things weren\'t okay at home', x: 'You stayed with me the whole day. Then smiled at one Sanskrit line.',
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
  { d: '1 Aug 2026', t: 'First wish. Again.', x: 'Two years, first both times. Doesn\'t feel like a coincidence ngl 😼',
    b: [['her', 'Happpiiee birthdayy soilesss 😼💅🏻'], ['me', 'be ready for the memes on your b\'day']] },
  { d: '11 Nov 2026', t: 'The cat finally arrived 🐈‍⬛', x: 'Two years of "I want a cat". Done.' },
  { d: '14 Dec 2026', t: 'Today', x: '17. And this site. You write what comes next, I\'ll edit it 😋🐈‍⬛' },
];

const FLAVOURS = [
  ['Chocolate', '#6b3f2a', 'May this year be just as rich. Money wise and every other wise 😋'],
  ['Butterscotch', '#e6a94a', 'Knees stay fine, dancing never stops 💃'],
  ['Oreo', '#3a3a3a', 'The Oct 4 flavour. Remember that day? I do 🐈‍⬛'],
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
  { split: [['😌', 'Me: "Good night 🛌🏻"'], ['🌞', 'Her, at 11 PM: "Good night 🌞"']], top: 'Physics doesn\'t apply to her', foot: 'sun at night. every single time.' },
  { top: 'Boards plan B', img: STK('bhangra', '🕺', 'md') + STK('exam', '📝', 'md'), cap: 'nothing works? bhangra', foot: 'paper: passed. bhangra: pending.' },
  { split: [['🙂', '"I recognise people really fast"'], ['💀', 'called me "digital kiddo" for a whole year']], top: 'Who am I?', foot: 'twin now tho. got promoted.' },
  { top: 'Me, for 2 years', img: STK('waiting', '🧍‍♂️', 'md') + STK('cat', '🐈‍⬛', 'md'), cap: 'hearing "I want a cat"', foot: 'Nov 2026: mission complete' },
  { split: [['🌞', 'Her: "You cannot hurt me cuz I never expected from you to be nice to me"'], ['🤔', 'Me: was that a compliment or a roast?']], top: 'Still haven\'t decided', foot: 'you said "in a good way". I believe you 😂🐈‍⬛' },
];

const PET_LINES = [
  'purrr… 🐈‍⬛', 'Happy kitty', 'Keep going, it\'s getting obsessed',
  'Finally someone obsessed with you ✨', 'Well. One more. Apart from the cat 😔🥀',
  'purrrrrrrrr', 'Tell it "good night 🌞" too', 'Cat says "this girl is the best". Agreed.',
];

const PSST = [
  'psst… wanna know how many days this site took?',
  'Not as many as the years I\'ve… nvm. Some other day 😔🥀',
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
let hasSong = false;
bgm.preload = 'metadata';
bgm.addEventListener('loadedmetadata', () => { hasSong = true; });

$('#openBtn').addEventListener('click', e => {
  burst(e.clientX, e.clientY, ['🎀', '💛', '💙', '✨'], 22);
  $('#gate').classList.add('gone');
  document.body.classList.remove('locked');
});
musicBtn.addEventListener('click', () => {
  if (bgm.paused) { bgm.volume = 0.55; bgm.play(); musicBtn.classList.add('playing'); }
  else { bgm.pause(); musicBtn.classList.remove('playing'); }
});

// ---------- Resume ----------
const chips = $('#chips'), chipNote = $('#chipNote');
ROLES.forEach(([name, note]) => {
  const c = el('button', 'chip', esc(name));
  c.addEventListener('click', () => {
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
FLAVOURS.forEach(([name, col, msg]) => {
  const b = el('button', 'flav', `<i style="background:${col}"></i>${esc(name)}`);
  b.addEventListener('click', () => {
    if (scoops.children.length >= 4) scoops.innerHTML = '';
    const s = el('div', 'scoop'); s.style.background = col; scoops.appendChild(s);
    $('#scoopNote').textContent = msg;
    burst(...centerOf(s), ['🍦', '✨'], 6);
  });
  $('#flavours').appendChild(b);
});

// ---------- Books ----------
BOOKS.forEach(([title, col, h, msg]) => {
  const b = el('button', 'book' + (col ? '' : ' blank'), esc(title));
  if (col) b.style.background = col;
  b.style.height = h + 'px';
  b.addEventListener('click', () => {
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
  pets++;
  const c = $('#petCat'); c.classList.remove('purr'); void c.offsetWidth; c.classList.add('purr');
  $('#petNote').innerHTML = `pets: ${pets}<br>${esc(PET_LINES[(pets - 1) % PET_LINES.length])}`;
  burst(e.clientX || centerOf(c)[0], e.clientY || centerOf(c)[1], ['💛', '🐾', '💙'], 8);
});

// ---------- Candles ----------
const CANDLE_COUNT = 5;
let lit = CANDLE_COUNT;
for (let i = 0; i < CANDLE_COUNT; i++) {
  const c = el('div', 'candle'); const b = el('button'); b.setAttribute('aria-label', 'candle');
  b.addEventListener('click', e => {
    if (c.classList.contains('out')) return;
    c.classList.add('out'); lit--;
    if (lit === 0) {
      $('#wish').hidden = false;
      const [x, y] = centerOf($('.cake'));
      burst(x, y, ['🎉', '💛', '💙', '✨', '🐈‍⬛', '🎂'], 40);
    }
  });
  c.appendChild(b); $('#candles').appendChild(c);
}

// ---------- Easter egg ----------
let psst = 0;
$('#tinyCat').addEventListener('click', () => {
  const p = $('#psst'); p.hidden = false; p.textContent = PSST[Math.min(psst++, PSST.length - 1)];
});

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(r => io.observe(r));

// =====================================================================
// v3: tracks, shared player, stickers, posters, favourites bento
// =====================================================================
const TRACKS = [
  { src: 'assets/voice/track1.m4a', title: '10:10 AM', sub: 'Dec 6, 2026', cover: 'assets/her-smile.jpg', tint: '#f2b84b', plays: '∞ plays' },
  { src: 'assets/voice/track2.m4a', title: 'Poetry, Vol. 1', sub: 'Aug 4, 2025', cover: 'assets/her-saree.jpg', tint: '#8fb8dc', plays: '147 plays' },
  { src: 'assets/voice/track3.m4a', title: 'Night Before Maths', sub: 'Feb 16, 2026', cover: 'assets/books.jpg', tint: '#9ac7a5', plays: '89 plays' },
  { src: 'assets/voice/track4.m4a', title: 'Farewell Night (Twin Version)', sub: 'Feb 13, 2026', cover: 'assets/her-red.jpg', tint: '#f7a8a0', plays: '64 plays' },
  { src: 'assets/voice/track5.m4a', title: 'Aien??', sub: 'May 10, 2026', cover: 'assets/icecream.jpg', tint: '#c9b8f0', plays: '41 plays' },
];
const ARTIST = 'Tripti';
const ARTIST_PHOTO = 'assets/her-saree.jpg';

// Drop photos into assets/photos/ with these names. Missing ones show a placeholder.
const PHOTOS = [
  { src: 'assets/photos/1.jpg', cap: '' },
  { src: 'assets/photos/2.jpg', cap: '' },
  { src: 'assets/photos/3.jpg', cap: '' },
  { src: 'assets/photos/4.jpg', cap: '' },
  { src: 'assets/photos/5.jpg', cap: '' },
  { src: 'assets/photos/6.jpg', cap: '' },
];

// ---------- Shared audio player (voice notes + Guzarish) ----------
const player = new Audio(); player.preload = 'none';
const AUDIO = {};                                    // key -> src
TRACKS.forEach((t, i) => AUDIO['t' + i] = t.src);
AUDIO.guz = 'assets/guzarish.mp3';
let nowKey = null, nowIdx = -1;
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
  if (nowKey === key && !player.paused) { player.pause(); return; }
  if (nowKey !== key) { player.src = AUDIO[key]; nowKey = key; nowIdx = key[0] === 't' ? +key.slice(1) : -1; }
  player.play().catch(() => {});
}
const playTrack = i => playKey('t' + i);
function syncAudioUI() {
  document.querySelectorAll('[data-audio]').forEach(n => {
    const on = n.dataset.audio === nowKey && !player.paused;
    n.classList.toggle('playing', on);
    n.classList.toggle('loaded', n.dataset.audio === nowKey);
  });
}
['play', 'pause', 'ended'].forEach(ev => player.addEventListener(ev, syncAudioUI));
player.addEventListener('ended', () => { document.querySelectorAll(`.ring`).forEach(r => r.style.strokeDashoffset = 100); });
player.addEventListener('timeupdate', () => {
  if (!nowKey) return;
  const p = player.duration ? player.currentTime / player.duration : 0;
  document.querySelectorAll(`[data-audio="${nowKey}"] .ring`).forEach(r => r.style.strokeDashoffset = 100 - p * 100);
  document.querySelectorAll(`.ptime[data-audio="${nowKey}"]`).forEach(t => t.textContent = `${fmt(player.currentTime)} / ${fmt(player.duration)}`);
  document.querySelectorAll(`.pbar[data-audio="${nowKey}"] i`).forEach(b => b.style.width = p * 100 + '%');
});
player.addEventListener('error', () => {
  document.querySelectorAll(`.ptime[data-audio="${nowKey}"]`).forEach(t => t.textContent = 'file missing 😔');
});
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
const FAV_TILES = [
  { cls: 'f-colour wide', label: 'Colours', note: 'that\'s why this whole site looks like this', html: `
      <div class="swatches"><div class="sw" style="--c:#bcd7ee"><b>Pastel blue</b><small>#BCD7EE</small></div>
      <div class="sw" style="--c:#f2b84b"><b>Amber</b><small>#F2B84B</small></div></div>` },
  { cls: 'f-song', label: 'Song', note: 'the Ghajini one', html: `
      <div class="vinyl" data-audio="guz"><div class="vinyl-disc"></div><div class="vinyl-sleeve"><span>Guzarish</span></div></div>
      <div class="mini"><span class="mini-t"><b>Guzarish</b><small>Ghajini</small></span>${PBTN('guz', 'sm')}</div>
      <span class="ptime" data-audio="guz"></span>` },
  { cls: 'f-ice', label: 'Ice cream', note: 'and Oreo, the Oct 4 one', html: `
      <div class="cones"><div class="cone2" style="--s:#6b3f2a"><i></i><b></b><span>Chocolate</span></div><div class="cone2" style="--s:#e6a94a"><i></i><b></b><span>Butterscotch</span></div><div class="cone2 oreo" style="--s:#f3efe6"><i></i><b></b><span>Oreo</span></div></div>` },
  { cls: 'f-place wide', label: 'Place', note: 'anywhere lush green & spiritual', html: `
      <div class="scene"><div class="sun"></div><div class="m m3"></div><div class="m m2"></div><div class="temple"></div><div class="m m1"></div><div class="mist"></div>
      </div>` },
  { cls: 'f-posters wide', label: 'Movies', note: 'swipe →', html: `<div class="poster-row">
      ${POSTER('vivah', 'Vivah', '#a3362b')}${POSTER('malamaal-weekly', 'Malamaal Weekly', '#c9861a')}${POSTER('harry-potter', 'Harry Potter', '#1f2a44')}${POSTER('bhool-bhulaiyaa', 'Bhool Bhulaiyaa', '#3b2a1a')}</div>` },
  { cls: 'f-posters', label: 'Cartoons', note: 'classics only', html: `<div class="poster-row">
      ${POSTER('chhota-bheem', 'Chhota Bheem', '#e07a1f')}${POSTER('krish-trish-baltiboy', 'Krish Trish & Baltiboy', '#3f7a3a')}${POSTER('roll-no-21', 'Roll No. 21', '#2c5fa8')}</div>` },
  { cls: 'f-posters', label: 'Series', note: 'and Bhabhiji lmao', html: `<div class="poster-row">
      ${POSTER('tvd', 'The Vampire Diaries', '#2b1d1d')}${POSTER('stranger-things', 'Stranger Things', '#7a1010')}${POSTER('bhabhiji', 'Bhabhiji Ghar Par Hai', '#b5432b')}</div>` },
  { cls: 'f-hobby wide', label: 'Hobbies', note: 'topper in all three', html: `
      <div class="hob">
        <div class="hob-i">${STK('mic', '🎤', 'big')}<small>Singing</small></div>
        <div class="hob-i"><svg class="hob-mandala" viewBox="0 0 200 200"><use href="#mandala"/></svg><small>Mandala</small></div>
        <button class="selfie" aria-label="Take a selfie"><span class="cam"><img src="assets/her-red.jpg" alt=""><i class="flash"></i><b class="rec">● SELFIE</b></span><span class="shutter"></span><small>Selfies (tap)</small></button>
      </div>` },
];
FAV_TILES.forEach(t => {
  $('#favGrid').appendChild(el('div', 'ftile ' + t.cls, `<div class="ft-label">${esc(t.label)}</div>${t.html}<div class="ft-note">${esc(t.note)}</div>`));
});
document.querySelectorAll('.selfie').forEach(b => b.addEventListener('click', () => {
  b.classList.remove('snap'); void b.offsetWidth; b.classList.add('snap');
}));
document.querySelectorAll('.vinyl').forEach(v => v.addEventListener('click', () => playKey('guz')));

// ---------- Photo dump ----------
$("#gallery").appendChild(el("div", "sticky", "this girl has 13 different personalities 📸"));
const polIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-view"); polIO.unobserve(e.target); } }), { threshold: .2 });
PHOTOS.forEach(p => {
  const fig = el('figure', 'pol');
  const img = new Image(); img.loading = 'lazy'; img.alt = p.cap || '';
  img.onerror = () => img.replaceWith(el('div', 'ph', '📷<br>photo coming soon'));
  img.src = p.src;
  fig.appendChild(img);
  if (p.cap) fig.appendChild(el('figcaption', '', esc(p.cap)));
  $('#gallery').appendChild(fig); polIO.observe(fig);
});

// ---------- Background song: plays throughout, steps aside for voice notes ----------
// Song: "Symphonia IX" by Current Joys → save your own copy as assets/song.mp3
const nowPill = $('#nowPlaying');
let bgmYielded = false, fadeRaf = 0;
function fadeBgm(to, ms = 600, then) {
  cancelAnimationFrame(fadeRaf);
  const from = bgm.volume, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / ms); bgm.volume = from + (to - from) * p; if (p < 1) fadeRaf = requestAnimationFrame(step); else then && then(); };
  fadeRaf = requestAnimationFrame(step);
}
function startBgm() {
  bgm.volume = 0;
  bgm.play().then(() => {
    musicBtn.hidden = false; musicBtn.classList.add('playing'); fadeBgm(0.55, 1500);
    nowPill.classList.add('show'); setTimeout(() => nowPill.classList.remove('show'), 5000);
  }).catch(() => {});
}
// replace the simple start in the gate with the fading one
$('#openBtn').addEventListener('click', startBgm);
musicBtn.addEventListener('click', () => {
  nowPill.classList.add('show'); setTimeout(() => nowPill.classList.remove('show'), 3000);
});
player.addEventListener('play', () => {
  if (!bgm.paused) { bgmYielded = true; fadeBgm(0, 400, () => bgm.pause()); musicBtn.classList.remove('playing'); }
});
['pause', 'ended'].forEach(ev => player.addEventListener(ev, () => {
  if (bgmYielded) { bgmYielded = false; bgm.play().then(() => { musicBtn.classList.add('playing'); fadeBgm(0.55, 1200); }).catch(() => {}); }
}));
let bgmHidden = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (!bgm.paused) { bgmHidden = true; bgm.pause(); } if (!player.paused) player.pause(); }
  else if (bgmHidden) { bgmHidden = false; bgm.play().catch(() => {}); }
});
