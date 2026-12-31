/* PERSONAL CONTENT — edit these lines to make the letter your own.
   To use your own licensed song, place it beside these files and set music to
   its filename, for example "our-song.mp3". Empty uses the quiet built-in score. */
const letter = {
  name: 'My ZarGay',
  nickname: 'My Skoon',
  year: '2027',
  music: '',
  intro: 'For someone who makes ordinary moments feel special...',
  invitation: 'I made a little something for you. Take a moment, and let it bloom.',
  loading: [
    'Initializing something special...',
    'Finding my favourite person...',
    'Loading beautiful memories...',
    'Preparing 2027 wishes...',
    'Success: One very special person found.'
  ],
  bridge: 'Some things are difficult to explain in words. So I tried to create something instead.',
  petals: [
    ["You're my Skoon.", "Sometimes the world feels loud, and then there's you. You have this beautiful way of making everything feel a little more peaceful."],
    ['My favourite notification is you.', 'No matter how ordinary the day is, seeing your name or receiving a message from you can make it better.'],
    ['Our little moments matter.', 'The random conversations, silly jokes, unexpected laughter, and tiny moments that might seem ordinary to everyone else mean something special to me.'],
    ["We don't have to be perfect.", "I don't expect every day to be easy. I just hope we keep choosing patience, honesty, kindness, and understanding as we grow."],
    ['I believe in your dreams.', 'I hope 2027 brings you closer to everything your heart is working towards. I want to see you happy, confident, and proud of yourself.'],
    ['You can always be yourself.', "On difficult days, you don't need to pretend everything is okay. You can talk, stay quiet, laugh, or simply be yourself."],
    ['My promise.', 'I cannot promise to be perfect, but I can promise to keep learning, listening, understanding, and showing you that you matter.'],
    ['One more thing...', 'You are not just part of a special moment. You are someone I am genuinely grateful to have in my world.']
  ],
  wishes: [
    'I wish you peaceful mornings.',
    'I wish you reasons to smile on difficult days.',
    'I wish you courage to chase your biggest dreams.',
    'I wish you success in everything you work hard for.',
    'I wish you people who understand your heart.',
    'And most importantly, I wish you a year in which you never forget how special you are.'
  ],
  stars: [
    'A star for your happiness.',
    'A star for your biggest dreams.',
    'A star for your peaceful days.',
    'A star for your beautiful smile.',
    'A star for your success.',
    'A star for all the little things your heart desires.'
  ],
  constellationMessage: 'Even among billions of stars, you will always be special to me.',
  envelope: {
    greeting: 'Dear ZarGay,',
    paragraphs: [
      'If I could choose one thing for this new year, it would be to see you happy, see your dreams come true, and watch you become everything you wish to be.',
      'Thank you for making ordinary moments feel a little more beautiful.',
      'No matter how many pages this little website has, some feelings will always be bigger than words.'
    ],
    closing: 'With love,',
    signature: 'Subhan ❤️'
  },
  gift: {
    greeting: 'Happy New Year, My ZarGay, My Skoon.',
    paragraphs: [
      'If I could give you one gift for 2027, it would be a year filled with happiness, peaceful moments, beautiful opportunities, and dreams coming true.',
      'May you always find reasons to smile.',
      'And whenever you look back at this little surprise, remember that someone made it with a lot of love, just for you.'
    ],
    signature: 'A little piece of my heart — Subhan. ❤️'
  },
  finale: [
    'I hope this year is gentle with you, generous with your dreams, and full of moments that make your heart happy.',
    'Whatever 2027 brings, I hope you always remember that you are special, appreciated, and deeply cared for.',
    'Thank you for being part of my world.',
    'I love you. ❤️'
  ]
};

const roseArtwork = `<svg class="rose-art" role="img" aria-label="An embroidered rose in a stitched golden oval" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 520" fill="none">
 <defs>
  <radialGradient id="halo"><stop stop-color="#b86a67" stop-opacity=".38"/><stop offset=".64" stop-color="#7b394c" stop-opacity=".23"/><stop offset="1" stop-color="#38182a" stop-opacity="0"/></radialGradient>
  <linearGradient id="outer" x1="0" y1="0" x2=".8" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#e78d98"/><stop offset=".32" stop-color="#b74761"/><stop offset=".7" stop-color="#812b46"/><stop offset="1" stop-color="#481b32"/></linearGradient>
  <linearGradient id="pink" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f5b8ae"/><stop offset=".4" stop-color="#d96d7d"/><stop offset="1" stop-color="#852b46"/></linearGradient>
  <linearGradient id="light" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#ffe1b4"/><stop offset=".35" stop-color="#efa389"/><stop offset=".7" stop-color="#c55869"/><stop offset="1" stop-color="#752c44"/></linearGradient>
  <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a3a178"/><stop offset=".36" stop-color="#636e58"/><stop offset=".7" stop-color="#3d5149"/><stop offset="1" stop-color="#253a36"/></linearGradient>
  <pattern id="thread" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><path d="M0 0V4 M2 0V4" stroke="#ffe1b9" stroke-opacity=".2" stroke-width=".65"/></pattern>
  
  <g id="rose-spark" fill="#e7bc83"><path d="M0 -10 2 -3 9 0 2 2 0 10 -2 2 -9 0 -2 -3Z"/><path d="M-5 -5 0 -2 5 -5 2 0 5 5 0 2 -5 5 -2 0Z" opacity=".55"/></g>
  <g id="leafShape">
   <path d="M0 0 C-19 -37 -58 -47 -89 -40 L-80 -33 -87 -32 -74 -24 -79 -22 -63 -15 -66 -12 C-40 1 -21 3 0 0Z" fill="url(#leaf)" stroke="#b6a77b" stroke-width="1.2"/>
   <path d="M-2 -1 Q-39 -25 -85 -39 M-20 -12 -28 -31 M-31 -18 -43 -37 M-44 -24 -56 -40 M-56 -29 -68 -40 M-23 -13 -44 -10 M-37 -20 -59 -17 M-51 -26 -72 -25 M-65 -32 -80 -31" stroke="#c4b38b" stroke-width=".9" opacity=".8"/>
   <path d="M0 0 C-19 -37 -58 -47 -89 -40 L-80 -33 -87 -32 -74 -24 -79 -22 -63 -15 -66 -12 C-40 1 -21 3 0 0Z" fill="url(#thread)" opacity=".65"/>
  </g>
 </defs>
 <ellipse cx="260" cy="250" rx="240" ry="245" fill="url(#halo)"/>
 <g stroke="#d3a672" fill="none">
  <ellipse cx="260" cy="255" rx="182" ry="226" stroke-width="1" opacity=".65"/>
  <ellipse cx="260" cy="255" rx="175" ry="219" stroke-width="2.4" stroke-dasharray="2 5" opacity=".8"/>
  <ellipse cx="260" cy="255" rx="166" ry="209" stroke-width=".8" opacity=".42"/>
  <path d="M91 260 Q72 176 131 107 M429 260 Q448 176 389 107 M104 335 Q119 406 173 441 M416 335 Q401 406 347 441" stroke-dasharray="2 4" opacity=".7"/>
 </g>
 <g opacity=".9">
  <use href="#rose-spark" transform="translate(100 183) scale(.8)"/><use href="#rose-spark" transform="translate(410 148) scale(.7)"/>
  <use href="#rose-spark" transform="translate(116 314) scale(.55)"/><use href="#rose-spark" transform="translate(402 308) scale(.8)"/>
  <use href="#rose-spark" transform="translate(187 71) scale(.55)"/><use href="#rose-spark" transform="translate(331 76) scale(.6)"/>
  <use href="#rose-spark" transform="translate(151 232) scale(.45)"/><use href="#rose-spark" transform="translate(374 244) scale(.48)"/>
  <use href="#rose-spark" transform="translate(160 372) scale(.5)"/><use href="#rose-spark" transform="translate(366 381) scale(.5)"/>
 </g>
 <g stroke="#d3a672" stroke-width="1.2" opacity=".75">
  <path d="M109 255 Q91 238 98 217 M103 240 Q89 236 88 227 M99 231 Q108 223 108 216 M411 255 Q429 238 422 217 M417 240 Q431 236 432 227 M421 231 Q412 223 412 216"/>
  <path d="M196 452 Q218 465 260 470 Q302 465 324 452"/>
 </g>
 <ellipse cx="265" cy="451" rx="72" ry="10" fill="#160b17" opacity=".28"/>
 <path d="M259 445 C247 389 275 315 260 218" stroke="#292b27" stroke-width="10" stroke-linecap="round"/>
 <path d="M259 445 C247 389 275 315 260 218" stroke="#a8a178" stroke-width="5" stroke-linecap="round"/>
 <path d="M259 445 C247 389 275 315 260 218" stroke="#e1bb85" stroke-width="1" stroke-dasharray="2 4"/>
 <path d="M260 363 Q230 326 204 319 M263 327 Q302 294 324 282" stroke="#879072" stroke-width="3"/>
 <use href="#leafShape" transform="translate(248 348) rotate(12) scale(1.07)"/>
 <use href="#leafShape" transform="translate(267 314) scale(-1.05 1.05) rotate(12)"/>
 <use href="#leafShape" transform="translate(255 405) rotate(-10) scale(.72)"/>
 <use href="#leafShape" transform="translate(262 380) scale(-.74 .74) rotate(-12)"/>
 <g transform="translate(260 245) scale(1.12) translate(-260 -245)">
 <g stroke="#e1a18e" stroke-width="1.6" stroke-linejoin="round">
  <path d="M260 248 C222 250 190 233 175 207 C162 185 157 159 163 143 C184 147 210 164 226 182 C207 145 215 112 234 100 C253 108 267 130 274 149 C281 117 302 101 320 102 C342 121 351 151 342 178 C359 157 375 147 390 149 C394 178 383 207 360 225 C334 246 301 252 260 248Z" fill="url(#outer)"/>
  <path d="M260 248 C222 250 190 233 175 207 C162 185 157 159 163 143 C184 147 210 164 226 182 C207 145 215 112 234 100 C253 108 267 130 274 149 C281 117 302 101 320 102 C342 121 351 151 342 178 C359 157 375 147 390 149 C394 178 383 207 360 225 C334 246 301 252 260 248Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M250 245 C217 240 187 217 177 187 C170 169 168 151 163 143 C187 150 219 170 235 192 C242 208 246 229 250 245Z" fill="url(#outer)"/>
  <path d="M250 245 C217 240 187 217 177 187 C170 169 168 151 163 143 C187 150 219 170 235 192 C242 208 246 229 250 245Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M259 245 C279 225 305 189 342 178 C360 168 377 157 390 149 C388 174 377 204 356 220 C333 239 296 249 259 245Z" fill="url(#outer)"/>
  <path d="M259 245 C279 225 305 189 342 178 C360 168 377 157 390 149 C388 174 377 204 356 220 C333 239 296 249 259 245Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M237 221 C209 204 199 172 203 147 C206 130 216 119 227 116 C249 127 267 150 275 174 C280 147 294 126 313 119 C331 129 343 150 338 174 C334 200 306 222 277 233Z" fill="url(#pink)"/>
  <path d="M237 221 C209 204 199 172 203 147 C206 130 216 119 227 116 C249 127 267 150 275 174 C280 147 294 126 313 119 C331 129 343 150 338 174 C334 200 306 222 277 233Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M240 224 C218 212 201 194 194 170 C216 172 246 187 262 204 C271 214 276 224 279 235 C263 234 250 229 240 224Z" fill="url(#pink)"/>
  <path d="M240 224 C218 212 201 194 194 170 C216 172 246 187 262 204 C271 214 276 224 279 235 C263 234 250 229 240 224Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M263 228 C278 196 309 179 346 169 C347 186 334 209 315 221 C296 232 278 236 263 228Z" fill="url(#pink)"/>
  <path d="M263 228 C278 196 309 179 346 169 C347 186 334 209 315 221 C296 232 278 236 263 228Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M242 193 C226 176 225 150 236 137 C254 140 269 153 277 169 C284 150 298 137 311 137 C321 152 318 173 306 189 C290 207 260 213 242 193Z" fill="url(#light)"/>
  <path d="M242 193 C226 176 225 150 236 137 C254 140 269 153 277 169 C284 150 298 137 311 137 C321 152 318 173 306 189 C290 207 260 213 242 193Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M247 194 C238 183 236 170 239 156 C255 160 273 173 281 185 C291 173 304 164 318 159 C316 179 307 194 289 202 C270 209 256 204 247 194Z" fill="url(#pink)"/>
  <path d="M247 194 C238 183 236 170 239 156 C255 160 273 173 281 185 C291 173 304 164 318 159 C316 179 307 194 289 202 C270 209 256 204 247 194Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M253 169 C252 154 261 144 272 142 C285 144 296 155 299 167 C292 179 277 185 266 181Z" fill="url(#light)"/>
  <path d="M253 169 C252 154 261 144 272 142 C285 144 296 155 299 167 C292 179 277 185 266 181Z" fill="url(#thread)" stroke="none" opacity=".38"/>
  <path d="M260 166 C264 153 274 150 282 155 C291 160 289 169 282 174 C276 177 269 175 266 170 C274 172 281 168 280 163 C275 158 267 161 260 166Z" fill="#b85862"/>
  <path d="M210 205 C231 212 251 212 271 218 C297 209 322 197 335 185 C326 214 299 234 265 242 C243 237 223 224 210 205Z" fill="url(#pink)"/>
  <path d="M210 205 C231 212 251 212 271 218 C297 209 322 197 335 185 C326 214 299 234 265 242 C243 237 223 224 210 205Z" fill="url(#thread)" stroke="none" opacity=".38"/>
 </g>
 <g stroke="#ffd2b1" stroke-width="1" opacity=".65" stroke-linecap="round">
  <path d="M169 151 Q187 181 219 204 M174 161 Q184 193 205 208 M183 170 Q195 191 215 205 M183 180 Q196 206 226 220"/>
  <path d="M384 155 Q363 191 329 216 M379 168 Q363 198 343 212 M371 177 Q354 203 324 221"/>
  <path d="M226 122 Q245 143 253 161 M220 130 Q229 151 240 165 M313 125 Q297 141 290 155 M328 146 Q322 166 310 180"/>
  <path d="M199 175 Q226 192 247 208 M205 184 Q227 202 248 212 M338 176 Q312 190 292 209 M329 186 Q308 204 288 214"/>
  <path d="M220 212 Q246 229 265 234 M232 215 Q251 227 270 230 M281 230 Q305 220 318 207"/>
 </g>
 <path d="M260 248 Q228 238 215 219 Q240 226 259 240 Q282 230 305 219 Q287 243 260 248Z" fill="#59644c" stroke="#a8a17a" stroke-width="1.2"/>
 </g>
 <g fill="#dcb780"><path d="M260 462 264 470 260 478 256 470Z"/><circle cx="248" cy="468" r="2"/><circle cx="272" cy="468" r="2"/></g>
</svg>`;
const story = document.querySelector('#story');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let scene = 0;
let opened = 0;
let timers = [];
const newYear = new Date('2027-01-01T00:00:00+05:00').getTime();
let yearArrived = Date.now() >= newYear;
let grandPhase = '';
let midnightEntry = false;
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
const spark = '<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><use href="#spark"/></svg>';
const eyebrow = text => `<div class="eyebrow"><span class="tiny-diamond"></span><span class="rule"></span>${escapeText(text)}</div>`;
const action = (text, id) => `<button type="button" class="primary" id="${id}">${escapeText(text)} <span class="arrow" aria-hidden="true">→</span></button>`;
const corner = `<svg viewBox="0 0 72 72" fill="none" aria-hidden="true">
  <path d="M2 63V2h61M7 49V7h42M12 37V12h25" stroke="currentColor" stroke-width="1" opacity=".7"/>
  <path d="M4 56 9 51M4 46l5-5M4 36l5-5M4 26l5-5M16 4l-5 5M26 4l-5 5M36 4l-5 5M46 4l-5 5M56 4l-5 5" stroke="currentColor" stroke-width="1.5"/>
  <path d="m16 16 7-3 7 3 3 7-3 7-7 3-7-3-3-7z" fill="#9c4157" stroke="currentColor"/>
  <path d="m18 21 5-4 5 4-2 5-5 2-4-4 5 1 3-3-3-2-2 3" stroke="#efb396" stroke-width="1.3"/>
  <path d="M34 34q10-1 15 8M34 34q-1 10 8 15M39 37l5-1m-7 3-1 5" stroke="currentColor"/>
</svg>`;
function frame(body, label) {
  return `<section class="tapestry">
    ${['tl','tr','bl','br'].map(c => `<span class="corner ${c}">${corner}</span>`).join('')}
    ${body}
    <div class="scene-footer"><span>${escapeText(label)}</span>
      <div class="progress" role="progressbar" aria-label="Story progress" aria-valuemin="1" aria-valuemax="8" aria-valuenow="${scene + 1}">
      ${Array.from({length:8}, (_, i) => `<i class="${i <= scene ? 'filled' : ''}"></i>`).join('')}</div>
      <span>0${scene + 1} / 08</span>
    </div></section>`;
}
function burst() {
  if (reduced.matches) return;
  const layer = document.createElement('div');
  layer.className = 'burst';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 28; i++) {
    const bit = document.createElement('i');
    const x = 25 + Math.random() * 50, y = 25 + Math.random() * 45;
    bit.style.cssText = `--x:${x}%;--y:${y}%;--end-x:${x + (Math.random() - .5) * 45}%;--end-y:${y + (Math.random() - .6) * 50}%`;
    layer.append(bit);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 1500);
}
function go(next) {
  clearTimers();
  scene = next;
  render();
  const heading = story.querySelector('h1, h2');
  if (heading) { heading.tabIndex = -1; heading.focus({preventScroll:true}); }
  if (window.scrollY > 0) window.scrollTo({top:0, behavior: reduced.matches ? 'instant' : 'smooth'});
}
function bind(id, fn) { document.getElementById(id)?.addEventListener('click', fn); }

// Each petal has three stitched layers, all unfolding from the same centre.
function bloomArtwork() {
  const shape = 'M0 0 C-31 -27 -66 -66 -51 -111 C-41 -141 -16 -164 0 -178 C18 -159 43 -144 52 -111 C65 -68 31 -28 0 0Z';
  const veins = 'M0 -8 Q-10 -81 0 -165 M-3 -30 Q-29 -66 -40 -111 M3 -30 Q29 -66 40 -111 M-5 -54 Q-28 -85 -28 -131 M5 -54 Q28 -85 28 -131 M-2 -82 Q-15 -111 -13 -145 M2 -82 Q15 -111 13 -145';
  let petals = '';
  for (let layer = 0; layer < 3; layer++) {
    const scale = [1.1, .78, .49][layer];
    for (let i = 0; i < 8; i++) {
      const angle = i * 45 + layer * 22.5;
      petals += `<g transform="rotate(${angle}) scale(${scale})"><g class="petal-piece" data-petal="${i}">
        <path d="${shape}" fill="url(#bloom-${layer})" stroke="#e7aa8f" stroke-width="1.3"/>
        <path d="${veins}" fill="none" stroke="#ffdbb0" stroke-width="1" opacity=".45"/>
        <path d="M0 0 C-31 -27 -66 -66 -51 -111 C-41 -141 -16 -164 0 -178 C18 -159 43 -144 52 -111 C65 -68 31 -28 0 0Z" fill="url(#bloom-thread)" opacity=".45"/>
      </g></g>`;
    }
  }
  return `<svg class="bloom-art" viewBox="-245 -245 490 490" role="img" aria-label="An illustrated flower unfolding in eight petals">
    <defs>
      <linearGradient id="bloom-0" x2="1" y2="1"><stop stop-color="#e28b94"/><stop offset=".4" stop-color="#ac425c"/><stop offset="1" stop-color="#591e39"/></linearGradient>
      <linearGradient id="bloom-1" x2="1" y2="1"><stop stop-color="#ffd1b7"/><stop offset=".4" stop-color="#dd7c87"/><stop offset="1" stop-color="#9a3a57"/></linearGradient>
      <linearGradient id="bloom-2" x2="1" y2="1"><stop stop-color="#ffe4ae"/><stop offset=".45" stop-color="#e3a36f"/><stop offset="1" stop-color="#ad625a"/></linearGradient>
      <pattern id="bloom-thread" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><path d="M0 0v4" stroke="#ffe0b8" stroke-width="1"/></pattern>
    </defs>
    <circle r="226" fill="none" stroke="#ba895f" stroke-dasharray="2 6" opacity=".7"/>
    <circle r="218" fill="none" stroke="#ba895f" opacity=".35"/>
    ${petals}
    <g class="core"><circle r="18" fill="#dba26b" stroke="#ffe0a3" stroke-width="2"/><circle r="12" fill="#ffe0a3"/>
    ${Array.from({length:12}, (_,i) => `<circle cx="${Math.cos(i*Math.PI/6)*15}" cy="${Math.sin(i*Math.PI/6)*15}" r="2" fill="#fff0bb"/>`).join('')}</g>
  </svg>`;
}
function updateFlower() {
  story.querySelectorAll('.petal-piece').forEach(p => p.classList.toggle('open', Number(p.dataset.petal) < opened));
  story.querySelector('.bloom-art').classList.toggle('complete', opened === letter.petals.length);
  const panel = story.querySelector('#flower-message');
  const button = story.querySelector('#bloom-next');
  if (!opened) return;
  const [title, text] = letter.petals[opened - 1];
  panel.innerHTML = `${eyebrow(`Petal ${opened} of ${letter.petals.length}`)}
    <h2 class="scene-title">${escapeText(title)}</h2><p class="scene-text">${escapeText(text)}</p>
    ${opened === letter.petals.length ? '<p class="signature">Look what you made bloom ❤️</p>' : ''}`;
  button.innerHTML = `${opened === letter.petals.length ? 'One Last Surprise' : 'Open Next Petal'} <span class="arrow" aria-hidden="true">→</span>`;
}

// The six points and curved seams form a heart as the stars are discovered.
const starPoints = [[150,144],[204,98],[260,145],[315,98],[370,144],[260,276]];
const heartSeams = [
  'M150 144 Q150 94 204 98', 'M204 98 Q235 96 260 145',
  'M260 145 Q285 96 315 98', 'M315 98 Q370 94 370 144',
  'M370 144 Q374 204 260 276', 'M260 276 Q146 204 150 144'
];
function universeScene() {
  const dust = Array.from({length:75}, (_, i) => {
    const x = 14 + (i * 137 + 31) % 492, y = 13 + (i * 73 + 19) % 314;
    return `<circle cx="${x}" cy="${y}" r="${i % 5 === 0 ? 1.5 : .8}" opacity="${.35 + (i % 4) * .15}"/>`;
  }).join('');
  return frame(`<div class="scene-body center-scene universe-scene">
    ${eyebrow('A little universe for you')}
    <h2 class="scene-title">If I could put my wishes for you among the stars...</h2>
    <div class="sky-map">
      <svg class="sky-drawing" viewBox="0 0 520 340" aria-hidden="true">
        <defs>
          <linearGradient id="moon-gold" x2="1" y2="1"><stop stop-color="#ffe6b4"/><stop offset="1" stop-color="#bc8459"/></linearGradient>
          <pattern id="moon-thread" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0v4" stroke="#76434a" stroke-width=".7" opacity=".4"/></pattern>
        </defs>
        <g fill="#e9c38e">${dust}</g>
        <g transform="translate(444 23)" class="sky-moon">
          <path d="M26 0A28 28 0 1 0 53 39A25 25 0 0 1 26 0Z" fill="url(#moon-gold)" stroke="#f2d4a2" stroke-width="1"/>
          <path d="M26 0A28 28 0 1 0 53 39A25 25 0 0 1 26 0Z" fill="url(#moon-thread)"/>
        </g>
        <g class="sky-trim" fill="none" stroke="#c29b70" stroke-width="1">
          <path d="M12 24h29l9-9h24 M508 316h-29l-9 9h-24 M12 316h29l9 9h24"/>
          <path d="m23 39 4 4-4 4-4-4z M497 293l4 4-4 4-4-4z M23 293l4 4-4 4-4-4z"/>
        </g>
        ${heartSeams.map((d,i) => `<path class="heart-seam" data-seam="${i}" d="${d}" pathLength="1"/>`).join('')}
      </svg>
      ${starPoints.map(([x,y],i) => `<button type="button" class="wish-star" data-star="${i}"
        style="left:${x / 520 * 100}%;top:${y / 340 * 100}%" aria-label="Discover star ${i+1}" aria-pressed="false">
        <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 1 16.5 10.5 27 14l-10.5 3.5L14 27l-2.5-9.5L1 14l10.5-3.5Z"/><path d="m5 5 6 6M23 5l-6 6M5 23l6-6m12 6-6-6" fill="none" stroke="currentColor" stroke-width="1"/></svg>
      </button>`).join('')}
    </div>
    <div class="universe-note" aria-live="polite">
      <p id="star-wish" class="scene-text">Choose a star to discover a wish.</p>
      <p id="star-count" class="signature">0 of 6 stars discovered</p>
    </div>
    <div id="universe-next" hidden>${action('Open the Letter','to-envelope')}</div>
  </div>`, 'A little universe');
}
function bindUniverse() {
  const found = new Set();
  story.querySelectorAll('.wish-star').forEach(button => button.addEventListener('click', () => {
    const i = Number(button.dataset.star);
    found.add(i);
    button.classList.add('discovered');
    button.setAttribute('aria-pressed', 'true');
    button.setAttribute('aria-label', letter.stars[i]);
    story.querySelector('#star-wish').textContent = letter.stars[i];
    story.querySelector('#star-count').textContent = `${found.size} of ${letter.stars.length} stars discovered`;
    story.querySelectorAll('.heart-seam').forEach(seam => {
      const n = Number(seam.dataset.seam);
      seam.classList.toggle('connected', found.has(n) && found.has((n + 1) % starPoints.length));
    });
    if (found.size === starPoints.length && story.querySelector('#universe-next').hidden) {
      const note = document.createElement('p');
      note.className = 'constellation-message';
      note.textContent = letter.constellationMessage;
      story.querySelector('.universe-note').append(note);
      story.querySelector('#universe-next').hidden = false;
      bind('to-envelope', () => go(5));
      burst();
    }
  }));
}

function envelopeScene() {
  const e = letter.envelope;
  return frame(`<div class="scene-body center-scene envelope-scene">
    ${eyebrow('A letter just for you')}
    <h2 class="scene-title">There’s one more thing I wanted you to read...</h2>
    <div class="letter-stage" id="letter-stage">
      <button class="envelope-trigger" id="open-envelope" type="button" aria-label="Open the sealed letter for my Skoon" aria-expanded="false">
        <svg viewBox="0 0 600 370" aria-hidden="true">
          <defs>
            <linearGradient id="env-paper" x2="1" y2="1"><stop stop-color="#763349"/><stop offset=".48" stop-color="#502035"/><stop offset="1" stop-color="#35152a"/></linearGradient>
            <linearGradient id="env-flap" x2=".6" y2="1"><stop stop-color="#874057"/><stop offset="1" stop-color="#532038"/></linearGradient>
            <linearGradient id="wax" x2="1" y2="1"><stop stop-color="#db7782"/><stop offset=".45" stop-color="#a73f59"/><stop offset="1" stop-color="#6a253f"/></linearGradient>
            <pattern id="env-thread" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v5" stroke="#efb495" stroke-width=".7" opacity=".23"/></pattern>
            <clipPath id="seal-l"><rect x="250" y="150" width="50" height="100"/></clipPath>
            <clipPath id="seal-r"><rect x="300" y="150" width="50" height="100"/></clipPath>
            <g id="env-flower" fill="none" stroke="#dcaa80" stroke-width="1.5">
              <path d="M0 0q-12-8-8-15 8-2 8 15 4-18 11-14 4 8-11 14 16-5 16 3-5 7-16-3 8 13 0 16-7-5 0-16-15 9-17 1 3-7 17-1Z"/>
              <circle r="3" fill="#dcaa80"/>
            </g>
            <g id="seal-art">
              <path d="M300 158q10-5 17 3 13 0 17 12 10 8 5 19 4 12-6 20-4 12-16 13-8 8-18 3-11 5-20-3-13-1-17-13-10-8-5-20-5-11 5-19 4-12 17-12 9-8 21-3Z" fill="url(#wax)" stroke="#ed9d98" stroke-width="2"/>
              <circle cx="300" cy="193" r="27" fill="none" stroke="#f1a39a" stroke-width="1.3" opacity=".8"/>
              <text x="300" y="205" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="36" fill="#f1b7a0">S</text>
            </g>
          </defs>
          <rect x="30" y="66" width="540" height="274" rx="12" fill="url(#env-paper)" stroke="#e6b882" stroke-width="2"/>
          <path d="M30 95 300 240 570 95v233q0 12-14 12H44q-14 0-14-12Z" fill="url(#env-paper)" stroke="#dbad7e" stroke-width="1.5"/>
          <path d="M30 95 300 240 570 95v233q0 12-14 12H44q-14 0-14-12Z" fill="url(#env-thread)"/>
          <path d="M40 330 249 216 M560 330 351 216 M42 322h516" fill="none" stroke="#c89a70" stroke-width="1" stroke-dasharray="3 4"/>
          <g class="envelope-flap">
            <path d="M30 80q0-14 14-14h512q14 0 14 14L300 238Z" fill="url(#env-flap)" stroke="#e6b882" stroke-width="2"/>
            <path d="M30 80q0-14 14-14h512q14 0 14 14L300 238Z" fill="url(#env-thread)"/>
            <path d="M47 80 300 225 553 80" fill="none" stroke="#e6b882" stroke-width="1.2" stroke-dasharray="3 4"/>
          </g>
          <g opacity=".85"><use href="#env-flower" transform="translate(72 281) scale(.8)"/><use href="#env-flower" transform="translate(95 297) scale(.5)"/>
            <use href="#env-flower" transform="translate(528 281) scale(.8)"/><use href="#env-flower" transform="translate(505 297) scale(.5)"/></g>
          <text x="300" y="299" text-anchor="middle" fill="#f1c49b" font-family="Georgia, serif" font-style="italic" font-size="25">For my Skoon.</text>
          <g class="seal-half seal-left" clip-path="url(#seal-l)"><use href="#seal-art"/></g>
          <g class="seal-half seal-right" clip-path="url(#seal-r)"><use href="#seal-art"/></g>
        </svg>
      </button>
      <svg class="envelope-pocket" viewBox="0 0 540 120" aria-hidden="true">
        <path d="M1 1 270 75 539 1v104q0 14-14 14H15q-14 0-14-14Z" fill="url(#env-paper)" stroke="#dbad7e" stroke-width="2"/>
        <path d="M1 1 270 75 539 1v104q0 14-14 14H15q-14 0-14-14Z" fill="url(#env-thread)"/>
        <path d="m12 110 180-58m336 58L348 52" fill="none" stroke="#c89a70" stroke-width="1" stroke-dasharray="3 4"/>
      </svg>
      <article class="letter-paper" id="letter-paper" hidden tabindex="-1" aria-label="Letter from Subhan">
        <p class="letter-greeting">${escapeText(e.greeting)}</p>
        ${e.paragraphs.map(p => `<p>${escapeText(p)}</p>`).join('')}
        <p class="letter-closing">${escapeText(e.closing)}<br><em>${escapeText(e.signature)}</em></p>
      </article>
    </div>
    <p id="envelope-hint" class="signature">Tap the envelope to break the seal</p>
    <div id="letter-next" hidden>${action('Continue to the Finale','to-finale')}</div>
  </div>`, 'The sealed letter');
}
function bindEnvelope() {
  bind('open-envelope', () => {
    const trigger = story.querySelector('#open-envelope');
    const paper = story.querySelector('#letter-paper');
    trigger.setAttribute('aria-expanded', 'true');
    trigger.disabled = true;
    trigger.setAttribute('aria-hidden', 'true');
    story.querySelector('#letter-stage').classList.add('unsealed');
    paper.hidden = false;
    story.querySelector('#envelope-hint').hidden = true;
    later(() => {
      story.querySelector('#letter-next').hidden = false;
      paper.focus({preventScroll:true});
      bind('to-finale', () => { go(6); burst(); });
    }, reduced.matches ? 20 : 1050);
  });
}

function giftArtwork() {
  return `<svg class="gift-art" viewBox="0 0 360 300" aria-hidden="true">
    <defs>
      <linearGradient id="gift-front" x2="1" y2="1"><stop stop-color="#a44b64"/><stop offset=".55" stop-color="#722d48"/><stop offset="1" stop-color="#4b1b35"/></linearGradient>
      <linearGradient id="gift-side" x2="1" y2="1"><stop stop-color="#702b46"/><stop offset="1" stop-color="#40182f"/></linearGradient>
      <linearGradient id="gift-gold" x2="1" y2=".7"><stop stop-color="#fff0b8"/><stop offset=".32" stop-color="#dbad73"/><stop offset=".6" stop-color="#f6d69a"/><stop offset="1" stop-color="#a6734e"/></linearGradient>
      <pattern id="gift-thread" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0v5" stroke="#f4bd9b" stroke-width=".8" opacity=".3"/></pattern>
    </defs>
    <ellipse cx="180" cy="274" rx="112" ry="9" fill="#170c1a" opacity=".4"/>
    <g class="gift-heart">
      <path d="M180 91c-8-10-27-19-27-33 0-17 19-22 27-7 8-15 27-10 27 7 0 14-19 23-27 33Z" fill="url(#gift-gold)" stroke="#ffe8b0" stroke-width="2"/>
      <path d="M159 59q0-11 11-11" fill="none" stroke="#fff2c6" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="gift-sparks" fill="#f6ce88">
      ${[[134,72],[224,67],[119,99],[238,100],[180,24],[151,38],[208,34]].map(([x,y]) => `<path d="M${x} ${y-5}l1.5 3.5L${x+5} ${y}l-3.5 1.5L${x} ${y+5}l-1.5-3.5L${x-5} ${y}l3.5-1.5Z"/>`).join('')}
    </g>
    <g stroke="#dca879" stroke-width="1.5" stroke-linejoin="round">
      <path d="M70 130 190 166v99L70 221Z" fill="url(#gift-front)"/>
      <path d="M190 166 290 130v91l-100 44Z" fill="url(#gift-side)"/>
      <path d="M70 130 190 166v99L70 221Z M190 166 290 130v91l-100 44Z" fill="url(#gift-thread)" stroke="none"/>
      <path d="m80 143 99 30v80l-99-38Z m120 31 80-29v69l-80 35Z" fill="none" stroke-dasharray="3 4" opacity=".7"/>
      <path d="m115 143 24 7v97l-24-9Z M230 152l22-8v95l-22 10Z" fill="url(#gift-gold)" stroke="#edc994"/>
    </g>
    <g class="gift-lid" stroke="#efc58e" stroke-width="1.6" stroke-linejoin="round">
      <path d="M62 115 170 79 300 114 190 155Z" fill="url(#gift-front)"/>
      <path d="M62 115 190 155v20L62 135Z" fill="#79334b"/>
      <path d="M190 155 300 114v21l-110 40Z" fill="#512039"/>
      <path d="M62 115 170 79 300 114 190 155Z" fill="url(#gift-thread)" stroke="none"/>
      <path d="m113 98 25-8 129 36-24 9Z M113 130l25 8v19l-25-8Z M243 135l24-9v21l-24 9Z" fill="url(#gift-gold)"/>
      <g class="gift-bow" fill="url(#gift-gold)">
        <path d="M181 105c-20-6-42-10-43-25-1-19 28-14 43 25Z"/>
        <path d="M181 105c14-28 38-36 46-23 10 18-20 22-46 23Z"/>
        <path d="M180 104q-12 3-22 18l-7-7-9 1q12-15 34-17Z M183 103q19 1 37 13l-10 1-5 7q-10-12-26-17Z"/>
        <ellipse cx="181" cy="104" rx="9" ry="7"/>
      </g>
    </g>
  </svg>`;
}
function renderGrandFinale() {
  grandPhase = '';
  const units = ['Days','Hours','Minutes','Seconds'];
  const dust = Array.from({length:65}, (_,i) => `<circle cx="${(i*173+27)%1000}" cy="${(i*97+17)%600}" r="${i%4===0 ? 2 : 1}" opacity="${.3+(i%4)*.15}"/>`).join('');
  story.innerHTML = frame(`<div class="grand-finale" id="grand-finale">
    <svg class="grand-sky" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="grand-dust" fill="#e9c18b">${dust}</g>
      <g class="fireworks" fill="none" stroke="#e9bc7f" stroke-width="1.5">
        ${[[120,120,1],[860,150,.85],[760,420,.6],[210,450,.65]].map(([x,y,s]) => `<g transform="translate(${x} ${y}) scale(${s})">
          ${Array.from({length:12},(_,i) => `<path d="M0-14Q-5-35 0-56" transform="rotate(${i*30})"/><circle cx="0" cy="-62" r="1.6" transform="rotate(${i*30})" fill="#e9bc7f"/>`).join('')}
        </g>`).join('')}
      </g>
      <g class="grand-ornaments">
        <use href="#pixel-rose" x="35" y="495" width="32" height="36"/>
        <use href="#pixel-rose" x="925" y="65" width="32" height="36"/>
        <path d="M45 92c-5-7-13-10-13-16 0-7 9-10 13-3 4-7 13-4 13 3 0 6-8 9-13 16Z" fill="#d99587"/>
      </g>
      <g class="grand-hearts" fill="#e8b886">
        ${[[95,355],[875,320],[235,75],[760,95],[130,520],[910,500]].map(([x,y]) => `<path d="M0 8c-3-4-9-7-9-12 0-5 6-7 9-2 3-5 9-3 9 2 0 5-6 8-9 12Z" transform="translate(${x} ${y})"/>`).join('')}
      </g>
    </svg>
    <div class="grand-content">
      ${eyebrow('New Year · 2027')}
      <h2 class="scene-title" id="grand-title">Something Beautiful Begins In...</h2>
      <div class="countdown-grid" role="timer" aria-label="Countdown to midnight Pakistan time" aria-live="off">
        ${units.map(unit => `<div class="count-unit"><span class="count-number" id="count-${unit.toLowerCase()}">00</span><span class="count-label">${unit}</span></div>`).join('')}
      </div>
      <p class="grand-subtitle" id="grand-subtitle">Waiting for a beautiful new beginning with you...</p>
      <p class="midnight-message" id="midnight-message" hidden>IT'S 2027, MY ZARGAY! ❤️</p>
      <div class="year-flash" id="year-flash" hidden aria-hidden="true">2027</div>
      <div class="gift-section" id="gift-section" hidden>
        <div class="gift-visual" id="gift-visual">${giftArtwork()}</div>
        <p class="gift-intro" id="gift-intro">I saved one last little surprise for you...</p>
        <button class="primary" id="open-gift" type="button">Open Your New Year Gift <span class="arrow" aria-hidden="true">→</span></button>
        <article class="gift-message" id="gift-message" hidden tabindex="-1" aria-live="polite">
          <h3>${escapeText(letter.gift.greeting)}</h3>
          ${letter.gift.paragraphs.map(p => `<p>${escapeText(p)}</p>`).join('')}
          <p class="personal-signature">${escapeText(letter.gift.signature)}</p>
        </article>
      </div>
      <button class="text-button" id="explore-story" type="button">Explore Our Little Story</button>
    </div>
  </div>`, 'New Year countdown');
  bind('explore-story', () => { opened = 0; go(0); });
  bind('open-gift', () => {
    story.querySelector('#gift-visual').classList.add('gift-open');
    story.querySelector('#open-gift').hidden = true;
    story.querySelector('#gift-intro').hidden = true;
    later(() => {
      const message = story.querySelector('#gift-message');
      message.hidden = false;
      message.focus();
    }, reduced.matches ? 0 : 650);
  });
  updateGrand(midnightEntry);
}
function updateGrand(atMidnight) {
  if (scene !== 7) return;
  const root = story.querySelector('#grand-finale');
  if (!root) return;
  const remaining = yearArrived ? 0 : Math.max(0, Math.ceil((newYear - Date.now()) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60];
  ['days','hours','minutes','seconds'].forEach((unit,i) => {
    const node = story.querySelector('#count-' + unit);
    const value = String(values[i]).padStart(2,'0');
    if (node.textContent !== value) {
      node.textContent = value;
      node.dataset.tick = node.dataset.tick === 'a' ? 'b' : 'a';
    }
  });
  if (remaining > 0 || grandPhase === 'after') return;
  grandPhase = 'after';
  root.classList.add('grand-after');
  story.querySelector('#grand-title').textContent = '2027 IS HERE! ❤️';
  story.querySelector('#grand-subtitle').textContent = 'A new year, another chance to make beautiful memories.';
  story.querySelector('#midnight-message').hidden = false;
  const showGift = () => {
    story.querySelector('#year-flash').hidden = true;
    story.querySelector('#gift-section').hidden = false;
  };
  if (atMidnight && !reduced.matches) {
    root.classList.add('midnight-struck');
    story.querySelector('#year-flash').hidden = false;
    later(showGift, 2300);
    burst();
  } else showGift();
}
function render() {
  document.body.classList.toggle('grand-mode', scene === 7);
  if (scene === 0) {
    story.innerHTML = frame(`<div class="hero-grid">
      <div class="hero-copy">
        ${eyebrow('A New Year love letter · ' + letter.year)}
        <p class="intro-line">${escapeText(letter.intro)}</p>
        <h1>${escapeText(letter.name)},<em>${escapeText(letter.nickname)} <span aria-label="love">♡</span></em></h1>
        <p class="hero-description">${escapeText(letter.invitation)}</p>
        ${action('Open Your Surprise', 'open-story')}
      </div>
      <div class="hero-art">
        ${roseArtwork}
        <svg class="hero-motes" viewBox="0 0 520 520" aria-hidden="true">
          <g><path d="m65 125 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><path d="m451 217 1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5Z"/></g>
          <g><path d="m113 99 2.5 3-2.5 3-2.5-3Z"/><path d="m397 396 3 4-3 4-3-4Z"/><circle cx="91" cy="276" r="1.6"/></g>
          <g><path d="m428 108 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/><circle cx="122" cy="394" r="1.8"/></g>
        </svg>
        <span class="art-caption">A rose for you</span>
      </div>
    </div>`, 'The first surprise');
    bind('open-story', () => { burst(); go(1); });
  } else if (scene === 1) {
    story.innerHTML = frame(`<div class="scene-body center-scene">
      ${eyebrow('A little digital magic')}<h2 class="scene-title">Finding my favourite person</h2>
      <div class="terminal"><div id="terminal-lines" aria-live="polite"></div>
      <div class="loading-track"><span id="load-bar" style="width:0%"></span></div></div>
      <div id="bridge" hidden><p class="scene-text">${escapeText(letter.bridge)}</p><br>${action('Continue to the Flower','to-flower')}</div>
    </div>`, 'A little digital magic');
    letter.loading.forEach((line, i) => later(() => {
      const p = document.createElement('p'); p.textContent = '› ' + line;
      story.querySelector('#terminal-lines').append(p);
      story.querySelector('#load-bar').style.width = ((i + 1) / letter.loading.length * 100) + '%';
      if (i === letter.loading.length - 1) {
        story.querySelector('#bridge').hidden = false;
        bind('to-flower', () => { opened = 0; go(2); });
      }
    }, (i + 1) * (reduced.matches ? 70 : 420)));
  } else if (scene === 2) {
    story.innerHTML = frame(`<div class="flower-grid">
      <div class="flower-wrap">${bloomArtwork()}</div>
      <div class="flower-copy">
        <div id="flower-message" class="message-panel flower-copy" aria-live="polite">
          ${eyebrow('The flower')}<h2 class="scene-title">Every petal has a little something I want you to know...</h2>
        </div>
        ${action('Let it Bloom', 'bloom-next')}
      </div></div>`, 'The flower');
    bind('bloom-next', () => {
      if (opened === letter.petals.length) { go(3); return; }
      opened++; updateFlower();
      if (opened === letter.petals.length) burst();
    });
  } else if (scene === 3) {
    story.innerHTML = frame(`<div class="scene-body center-scene">
      <svg class="moon-art" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M52 10A38 38 0 1 0 86 66A34 34 0 0 1 52 10Z" fill="#e6ba81" stroke="#ffe0aa" stroke-width="1.5"/>
        <path d="m74 12 2 7 7 2-7 2-2 7-2-7-7-2 7-2zm16 27 1 4 4 1-4 1-1 4-1-4-4-1 4-1z" fill="currentColor"/>
        <path d="M20 48q0 26 26 36" fill="none" stroke="#9d765a" stroke-dasharray="2 3" stroke-width="2"/>
      </svg>
      ${eyebrow('Midnight wishes')}<h2 class="scene-title">Before ${escapeText(letter.year)} begins...</h2>
      <div id="wish-list" class="wish-list" aria-live="polite"></div>
      <div id="wish-next" hidden>${action('Explore the Universe','to-universe')}</div>
    </div>`, 'New Year wishes');
    letter.wishes.forEach((wish, i) => later(() => {
      const p = document.createElement('p'); p.className = 'wish'; p.textContent = wish;
      story.querySelector('#wish-list').append(p);
      if (i === letter.wishes.length - 1) {
        story.querySelector('#wish-next').hidden = false;
        bind('to-universe', () => { go(4); burst(); });
      }
    }, (i + 1) * (reduced.matches ? 80 : 650)));
  } else if (scene === 4) {
    story.innerHTML = universeScene();
    bindUniverse();
  } else if (scene === 5) {
    story.innerHTML = envelopeScene();
    bindEnvelope();
  } else if (scene === 6) {
    story.innerHTML = frame(`<div class="scene-body center-scene">
      ${eyebrow('With all my love')}${spark}
      <h2 class="scene-title">Happy New Year ${escapeText(letter.year)}</h2>
      <p class="final-names">${escapeText(letter.name)}.<br>${escapeText(letter.nickname)}.</p>
      <div class="final-letter">${letter.finale.map(p => `<p>${escapeText(p)}</p>`).join('')}</div>
      <p class="signature">Made with love, just for you.</p>
      <p class="personal-signature"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 17C8 14 2 11 2 6.5 2 2 8 2 10 6c2-4 8-4 8 .5 0 4.5-6 7.5-8 10.5Z"/></svg><span>A little piece of my heart — Subhan</span></p>
      ${action('Visit the New Year Countdown','to-countdown')}
      ${action('Replay Our Little Story','replay')}
    </div>`, 'The final letter');
    bind('replay', () => { opened = 0; go(0); });
    bind('to-countdown', () => go(7));
  } else if (scene === 7) {
    renderGrandFinale();
  }
}

// Update the desktop spotlight and flower tilt at most once per frame.
let pointerFrame = 0, pointerX = 0, pointerY = 0;
window.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || reduced.matches) return;
  pointerX = e.clientX; pointerY = e.clientY;
  if (pointerFrame) return;
  pointerFrame = requestAnimationFrame(() => {
  pointerFrame = 0;
  document.documentElement.style.setProperty('--pointer-x', pointerX / innerWidth * 100 + '%');
  document.documentElement.style.setProperty('--pointer-y', pointerY / innerHeight * 100 + '%');
  const art = story.querySelector('.bloom-art');
  if (!art) return;
  const r = art.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (pointerX - r.left - r.width / 2) / r.width));
  const y = Math.max(-1, Math.min(1, (pointerY - r.top - r.height / 2) / r.height));
  art.style.setProperty('--tilt-x', -y * 9 + 'deg');
  art.style.setProperty('--tilt-y', x * 9 + 'deg');
  });
});
document.documentElement.addEventListener('pointerleave', () => {
  const art = story.querySelector('.bloom-art');
  if (art) { art.style.setProperty('--tilt-x', '0deg'); art.style.setProperty('--tilt-y', '0deg'); }
});

// Optional music. No audio context or media element is created until the button is pressed.
const musicButton = document.querySelector('#music-toggle');
let audioContext = null, audioElement = null, musicTimer = null, playing = false, bar = 0;
function playBar() {
  if (!audioContext || !playing) return;
  const ctx = audioContext;
  const chords = [[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]];
  const notes = chords[bar++ % chords.length];
  const start = ctx.currentTime + .05;
  notes.forEach((note, i) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = 440 * Math.pow(2, (note - 69) / 12);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(.035, start + 1.1 + i * .18);
    gain.gain.linearRampToValueAtTime(0, start + 5.9);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(start); osc.stop(start + 6);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  });
  [0,2,1,3].forEach((n, i) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), t = start + .45 + i * 1.18;
    osc.type = 'sine'; osc.frequency.value = 440 * Math.pow(2, (notes[n] + 12 - 69) / 12);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(.025, t + .06);
    gain.gain.exponentialRampToValueAtTime(.0001, t + 1.4);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(t); osc.stop(t + 1.5);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  });
}
musicButton.addEventListener('click', async () => {
  musicButton.disabled = true;
  try {
    if (playing) {
      playing = false; clearInterval(musicTimer);
      if (audioElement) audioElement.pause();
      if (audioContext) await audioContext.suspend();
    } else if (letter.music) {
      if (!audioElement) { audioElement = new Audio(letter.music); audioElement.loop = true; audioElement.volume = .22; }
      await audioElement.play(); playing = true;
    } else {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('Audio unavailable');
      if (!audioContext) audioContext = new AudioContextClass();
      await audioContext.resume(); playing = true; playBar(); musicTimer = setInterval(playBar, 6000);
    }
  } catch {
    playing = false; clearInterval(musicTimer);
    musicButton.querySelector('span').textContent = 'Music unavailable';
  } finally {
    musicButton.setAttribute('aria-pressed', String(playing));
    if (musicButton.querySelector('span').textContent !== 'Music unavailable' || playing)
      musicButton.querySelector('span').textContent = playing ? 'Music on' : 'Music off';
    musicButton.disabled = false;
  }
});
document.querySelector('#jump-countdown').addEventListener('click', () => {
  if (scene !== 7) go(7);
});
// Recalculate from the clock on every tick, including after a sleeping tab resumes.
function checkNewYear() {
  if (!yearArrived && Date.now() >= newYear) {
    yearArrived = true;
    if (scene !== 7) {
      midnightEntry = true;
      go(7);
      midnightEntry = false;
    } else updateGrand(true);
  } else if (scene === 7) updateGrand(false);
}
scene = yearArrived ? 7 : 0;
render();
setInterval(checkNewYear, 1000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) checkNewYear();
});
