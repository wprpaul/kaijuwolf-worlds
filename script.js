// JavaScript = the brain. It says what the page DOES.

// ---------- 1. Get the worlds ----------
async function start() {
  const list = document.getElementById('worldList');
  try {
    const answer = await fetch('worlds.json', { cache: 'no-cache' });
    if (!answer.ok) throw new Error('worlds.json was not found.');
    const data = await answer.json();
    if (!Array.isArray(data.worlds)) throw new Error('worlds.json needs a "worlds" list.');

    if (data.siteName) {
      document.getElementById('siteName').textContent = data.siteName;
      document.title = data.siteName + ' Worlds';
    }
    if (data.tagline) document.getElementById('tagline').textContent = data.tagline;

    list.replaceChildren(...data.worlds.map(makeCard));
    if (data.worlds.length === 0) showNote(list, 'No worlds here yet.');
  } catch (err) {
    // A missing comma in worlds.json is the most common reason you end up here.
    showNote(list, "The worlds didn't load. Check worlds.json. Details: " + err.message);
  }
}

function showNote(list, message) {
  list.replaceChildren(make('p', 'note', message));
}

// ---------- 2. Build one card for one world ----------
function makeCard(world) {
  const card = make('article', 'world');
  const art = make('div', 'art');
  const info = make('div', 'info');
  const name = world.name || 'Unnamed world';

  if (world.picture) {
    const img = make('img');
    img.src = world.picture;
    img.alt = 'Screenshot of ' + name;
    img.onerror = () => art.replaceChildren(pixelArt(name)); // picture missing? draw one
    art.append(img);
  } else {
    art.append(pixelArt(name));
  }

  info.append(make('h3', '', name));
  const facts = [world.version && 'Java ' + world.version, world.size].filter(Boolean).join(', ');
  if (facts) info.append(make('p', 'facts', facts));
  info.append(make('p', 'story', world.story || ''));
  if (world.mods) info.append(make('p', 'mods', 'Mods you need: ' + world.mods));

  if (isSafeLink(world.download)) {
    const button = make('a', 'button', 'Download world');
    button.href = world.download;
    info.append(button);
  } else {
    info.append(make('span', 'soon', 'Coming soon'));
  }

  card.append(art, info);
  return card;
}

// Makes one HTML element. textContent keeps it as plain words, never as code.
function make(tag, className = '', text = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

// Only allow files from our downloads folder, or https links.
function isSafeLink(link) {
  return typeof link === 'string' && (link.startsWith('downloads/') || link.startsWith('https://'));
}

// ---------- 3. Draw the blocky cherry blossom hills ----------
function pixelArt(name) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  // Turn the name into a number, so every world gets its own hills.
  let seed = 7;
  for (const letter of name) seed = (seed * 31 + letter.charCodeAt(0)) % 9973;
  drawScene(canvas, 128, 72, seed);
  return canvas;
}

function drawScene(canvas, w, h, seed) {
  canvas.width = w;
  canvas.height = h;
  const pen = canvas.getContext('2d');
  const box = (color, x, y, bw, bh) => { pen.fillStyle = color; pen.fillRect(Math.round(x), Math.round(y), bw, bh); };
  const random = () => (seed = (seed * 16807 + 11) % 2147483647) / 2147483647;

  // sky, in flat stripes like pixel art
  const sky = ['#15132a', '#241638', '#3b1a48', '#5c1f58', '#852a68', '#b04079'];
  sky.forEach((color, i) => box(color, 0, i * h / 7, w, Math.ceil(h / 7) + h));
  for (let i = 0; i < w / 5; i++) box('#ffd9ee', random() * w, random() * h * 0.3, 1, 1);

  // a square moon, because Minecraft
  const moonY = w < 110 ? h * 0.4 : h * 0.13; // on phones, keep it below the title
  box('#ffe3f2', w * 0.8, moonY, 11, 11);
  box('#f3bfdc', w * 0.8 + 6, moonY + 3, 3, 3);

  // three layers of hills, back to front
  const layers = [['#6b2a63', '#5a2456', 0.62], ['#3e2450', '#331e45', 0.72], ['#2f7d5b', '#3a2638', 0.84]];
  layers.forEach(([top, dirt, level], n) => {
    const shift = random() * 50;
    const ground = x => Math.round((h * level + Math.sin((x + shift) / (17 - n * 2)) * 5 + Math.sin((x + shift) / 7) * 2) / 2) * 2;
    for (let x = 0; x < w; x += 4) {
      box(dirt, x, ground(x), 4, h);
      box(top, x, ground(x), 4, n === 2 ? 3 : 2);
    }
    if (n === 0) return;
    // cherry trees
    for (let x = 12 + random() * 14; x < w - 8; x += 24 + random() * 34) {
      const y = ground(Math.floor(x / 4) * 4), size = n === 2 ? 1 : 0.7;
      const pinks = n === 2 ? ['#d9528f', '#ff7fc0', '#ffb3da'] : ['#8c3470', '#a94484', '#bb5594'];
      const s = v => Math.round(v * size);
      box(n === 2 ? '#4b2733' : '#331a30', x, y - s(13), s(3), s(13));
      box(pinks[0], x - s(8), y - s(19), s(19), s(8));
      box(pinks[1], x - s(6), y - s(23), s(15), s(9));
      box(pinks[2], x - s(3), y - s(23), s(7), s(3));
    }
  });
  // petals
  for (let i = 0; i < w / 5; i++) box('#ffb3da', random() * w, h * 0.55 + random() * h * 0.4, 1, 1);
}

function drawHero() {
  const canvas = document.getElementById('heroArt');
  const box = canvas.parentElement.getBoundingClientRect();
  drawScene(canvas, Math.round(box.width / 5), Math.round(box.height / 5), 2025);
}

addEventListener('resize', drawHero);
drawHero();
start();
