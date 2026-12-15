// Setiap template: gambar + senarai slot foto.
// Slot = 4 penjuru [kiriAtas, kananAtas, kananBawah, kiriBawah] dalam piksel gambar asal.
const TEMPLATES = [
  {
    id: 'lace', name: 'Lace (3 keping)', src: 'templates/lace-strip.jpg',
    slots: [
      [[170,97],[497,147],[468,380],[137,327]],
      [[190,495],[512,483],[522,708],[198,718]],
      [[165,882],[500,808],[530,1036],[195,1110]],
    ],
  },
  {
    id: 'vintage', name: 'Vintage', src: 'templates/vintage.jpg',
    slots: [[[125,70],[615,70],[615,573],[125,573]]],
  },
  {
    id: 'heart', name: 'Heart', src: 'templates/heart.jpg',
    slots: [[[158,167],[583,167],[583,603],[158,603]]],
  },
  {
    id: 'cats-a', name: 'Kucing A (4 keping)', src: 'templates/cats-right.jpg',
    slots: [
      [[369,0],[736,0],[736,246],[369,246]],
      [[369,246],[736,246],[736,491],[369,491]],
      [[369,491],[736,491],[736,737],[369,737]],
      [[369,737],[736,737],[736,981],[369,981]],
    ],
  },
  {
    id: 'cats-b', name: 'Kucing B (4 keping)', src: 'templates/cats-left.jpg',
    slots: [
      [[47,0],[628,0],[628,492],[47,492]],
      [[47,492],[628,492],[628,1008],[47,1008]],
      [[47,1008],[628,1008],[628,1524],[47,1524]],
      [[47,1524],[628,1524],[628,2048],[47,2048]],
    ],
  },
  {
    id: 'snoopy', name: 'Snoopy (2 keping)', src: 'templates/snoopy.jpg',
    slots: [
      [[258,196],[606,218],[583,567],[236,544]],
      [[40,660],[398,631],[428,990],[69,1019]],
    ],
  },
  {
    id: 'strip-bw', name: 'Strip Klasik (4 keping)', src: 'templates/strip-bw.jpg',
    slots: [
      [[168,61],[569,61],[569,328],[168,328]],
      [[168,367],[569,367],[569,634],[168,634]],
      [[168,674],[569,674],[569,941],[168,941]],
      [[168,980],[569,980],[569,1247],[168,1247]],
    ],
  },
  {
    id: 'strip-white', name: 'Strip Putih (3 keping)', src: 'templates/strip-white.jpg',
    slots: [
      [[48,28],[614,28],[614,315],[48,315]],
      [[48,338],[614,338],[614,626],[48,626]],
      [[48,649],[614,649],[614,924],[48,924]],
    ],
  },
  {
    id: 'camera', name: 'Kamera (2 keping)', src: 'templates/camera.jpg',
    slots: [
      [[244,490],[453,490],[453,716],[244,716]],
      [[243,734],[453,734],[453,959],[243,959]],
    ],
  },
  {
    id: 'vinyl', name: 'Vinyl (3 keping)', src: 'templates/vinyl.jpg',
    slots: [
      [[179,93],[421,36],[483,286],[237,345]],
      [[413,355],[639,434],[559,667],[331,590]],
      [[201,763],[448,708],[504,962],[256,1016]],
    ],
  },
  {
    id: 'film', name: 'Filem (4 keping)', src: 'templates/film.jpg',
    slots: [
      [[94,320],[342,320],[342,505],[94,505]],
      [[94,527],[342,527],[342,713],[94,713]],
      [[94,736],[342,736],[342,922],[94,922]],
      [[94,944],[342,944],[342,1130],[94,1130]],
    ],
  },
  {
    id: 'collage', name: 'Kolaj (4 keping)', src: 'templates/collage.jpg',
    over: [[250,336,17,136]], // tepi bingkai yang bertindih di atas slot: [x,y,lebar,tinggi]
    slots: [
      [[251,111],[604,111],[604,471],[251,471]],
      [[21,354],[249,354],[249,586],[21,586]],
      [[438,533],[665,533],[665,765],[438,765]],
      [[91,661],[420,661],[420,997],[91,997]],
    ],
  },
  {
    id: 'postcard', name: 'Poskad (2 keping)', src: 'templates/postcard.jpg',
    slots: [
      [[275,325],[736,268],[736,620],[317,669]],
      [[126,702],[617,771],[569,1119],[77,1050]],
    ],
  },
  {
    id: 'stickers', name: 'Stiker (6 keping)', src: 'templates/stickers.jpg',
    slots: [
      [[41,45],[336,48],[333,351],[37,348]],
      [[389,47],[686,47],[686,352],[389,352]],
      [[35,467],[336,471],[332,780],[30,777]],
      [[394,491],[683,491],[682,789],[392,788]],
      [[30,896],[328,900],[325,1206],[25,1202]],
      [[386,901],[691,901],[691,1214],[386,1214]],
    ],
  },
  {
    id: 'strip-clean', name: 'Strip Minimal (4 keping)', src: 'templates/strip-clean.jpg',
    slots: [
      [[244,122],[468,122],[468,329],[244,329]],
      [[244,356],[468,356],[468,563],[244,563]],
      [[244,589],[468,589],[468,797],[244,797]],
      [[244,823],[468,823],[468,1030],[244,1030]],
    ],
  },
  {
    id: 'snoopy-film', name: 'Snoopy Filem (5 keping)', src: 'templates/snoopy-film.jpg',
    slots: [
      [[256,337],[433,337],[433,483],[256,483]],
      [[256,497],[433,497],[433,645],[256,645]],
      [[256,661],[433,661],[433,807],[256,807]],
      [[256,821],[433,821],[433,972],[256,972]],
      [[256,987],[433,987],[433,1137],[256,1137]],
    ],
  },
  {
    id: 'star', name: 'Bintang Merah (3 keping)', src: 'templates/star.jpg',
    slots: [
      [[167,97],[511,100],[509,367],[164,364]],
      [[164,388],[509,390],[506,657],[162,654]],
      [[162,680],[506,682],[504,949],[160,946]],
    ],
  },
];

const $ = (id) => document.getElementById(id);
const video = $('video');
const canvas = $('stage-canvas');
const ctx = canvas.getContext('2d');

let tpl = null;        // template dipilih
let tplImg = null;     // HTMLImageElement
let shots = [];        // canvas selfie yang dah diambil
let stream = null;
let busy = false;
let raf = 0;

function show(name) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $('screen-' + name).classList.add('active');
}

// ---------- Senarai template ----------
for (const t of TEMPLATES) {
  const b = document.createElement('button');
  b.className = 'tpl';
  b.innerHTML = `<img src="${t.src}" alt=""><span>${t.name}</span>`;
  b.onclick = () => selectTemplate(t);
  $('template-list').appendChild(b);
}

function loadImage(src) {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

async function selectTemplate(t) {
  tpl = t;
  tplImg = await loadImage(t.src);
  canvas.width = tplImg.naturalWidth;
  canvas.height = tplImg.naturalHeight;
  shots = [];
  busy = false;
  $('countdown').hidden = true;
  $('flash').hidden = true;
  show('camera');
  updateInfo();
  await startCamera();
}

function updateInfo() {
  $('shot-info').textContent = tpl.slots.length > 1
    ? `Gambar ${Math.min(shots.length + 1, tpl.slots.length)} / ${tpl.slots.length}` : '';
}

// ---------- Kamera ----------
async function startCamera() {
  $('cam-error').hidden = true;
  setButtons(false);
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 1280 } },
      audio: false,
    });
    video.srcObject = stream;
    await video.play();
    loop();
  } catch (e) {
    $('cam-error').textContent = 'Tak dapat buka kamera. Sila benarkan akses kamera dan guna HTTPS. (' + e.name + ')';
    $('cam-error').hidden = false;
    setButtons(true);
  }
}

function stopCamera() {
  cancelAnimationFrame(raf);
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null;
}

// ---------- Lukis ----------
// Geometri slot quad: pusat, saiz, sudut putaran.
function slotGeom(slot) {
  const [tl, tr, br, bl] = slot;
  return {
    w: (Math.hypot(tr[0]-tl[0], tr[1]-tl[1]) + Math.hypot(br[0]-bl[0], br[1]-bl[1])) / 2,
    h: (Math.hypot(bl[0]-tl[0], bl[1]-tl[1]) + Math.hypot(br[0]-tr[0], br[1]-tr[1])) / 2,
    cx: (tl[0]+tr[0]+br[0]+bl[0]) / 4,
    cy: (tl[1]+tr[1]+br[1]+bl[1]) / 4,
    ang: Math.atan2(tr[1]-tl[1], tr[0]-tl[0]),
  };
}

function clipSlot(c, slot) {
  const [tl, tr, br, bl] = slot;
  c.beginPath();
  c.moveTo(...tl); c.lineTo(...tr); c.lineTo(...br); c.lineTo(...bl); c.closePath();
  c.clip();
}

// Slot kosong: tutup gambar asal dalam template dengan latar kosong + nombor slot.
function drawPlaceholder(c, slot, n) {
  const g = slotGeom(slot);
  c.save();
  clipSlot(c, slot);
  c.translate(g.cx, g.cy);
  c.rotate(g.ang);
  c.fillStyle = '#241a1d';
  c.fillRect(-g.w/2 - 2, -g.h/2 - 2, g.w + 4, g.h + 4);
  c.fillStyle = 'rgba(245,236,230,.35)';
  c.font = `600 ${Math.round(Math.min(g.w, g.h) * 0.3)}px system-ui, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(String(n), 0, 0);
  c.restore();
}

// Lukis sumber (video/canvas) ke dalam slot quad: cover-fit, diputar ikut sudut slot.
function drawIntoSlot(c, slot, src, sw, sh, mirror) {
  const g = slotGeom(slot);
  c.save();
  clipSlot(c, slot);
  c.translate(g.cx, g.cy);
  c.rotate(g.ang);
  if (mirror) c.scale(-1, 1);
  const scale = Math.max(g.w / sw, g.h / sh);
  const dw = sw * scale, dh = sh * scale;
  c.drawImage(src, -dw/2, -dh/2, dw, dh);
  c.restore();
}

// Lukis semula bahagian template yang patut berada di atas selfie.
function drawOver(c) {
  for (const [x, y, w, h] of tpl.over || []) c.drawImage(tplImg, x, y, w, h, x, y, w, h);
}

// iPhone/Safari tersasar bila <video> dilukis terus dengan clip/pusing/cermin,
// jadi salin frame ke canvas biasa dulu dan guna canvas tu selepas itu.
const frameBuf = document.createElement('canvas');
function grabFrame() {
  const w = video.videoWidth, h = video.videoHeight;
  if (frameBuf.width !== w || frameBuf.height !== h) { frameBuf.width = w; frameBuf.height = h; }
  frameBuf.getContext('2d').drawImage(video, 0, 0, w, h);
  return frameBuf;
}

function render(c, withLive) {
  c.drawImage(tplImg, 0, 0);
  tpl.slots.forEach((slot, i) => {
    if (shots[i]) {
      drawIntoSlot(c, slot, shots[i], shots[i].width, shots[i].height, false);
      return;
    }
    drawPlaceholder(c, slot, i + 1);
    if (withLive && i === shots.length && video.videoWidth) {
      const f = grabFrame();
      drawIntoSlot(c, slot, f, f.width, f.height, true);
    }
  });
  drawOver(c);
}

function loop() {
  render(ctx, true);
  raf = requestAnimationFrame(loop);
}

// ---------- Ambil gambar ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function countdown(n) {
  const el = $('countdown');
  el.hidden = false;
  for (let i = n; i > 0; i--) { el.textContent = i; await sleep(1000); }
  el.hidden = true;
}

function snapFrame() {
  // Simpan frame video (dicerminkan, macam selfie) ke canvas sendiri.
  const c = document.createElement('canvas');
  const f = grabFrame();
  c.width = f.width; c.height = f.height;
  const x = c.getContext('2d');
  x.translate(c.width, 0); x.scale(-1, 1);
  x.drawImage(f, 0, 0);
  return c;
}

function setButtons(disabled) {
  $('btn-snap').disabled = disabled;
  $('btn-timer').disabled = disabled;
  if (disabled) closeMenu();
}

function flash() {
  const f = $('flash');
  f.hidden = false; f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '';
  setTimeout(() => (f.hidden = true), 400);
}

// Snap terus: satu tekan = satu gambar (isi slot seterusnya).
async function snapNow() {
  if (busy || !video.videoWidth) return;
  busy = true; setButtons(true);
  shots.push(snapFrame());
  flash();
  updateInfo();
  await sleep(350);
  busy = false;
  if (shots.length >= tpl.slots.length) finish(); else setButtons(false);
}

// Timer: kira mundur `sec` saat sebelum setiap gambar, sampai semua slot penuh.
async function snapTimer(sec) {
  if (busy || !video.videoWidth) return;
  busy = true; setButtons(true);
  try {
    while (shots.length < tpl.slots.length) {
      updateInfo();
      await countdown(sec);
      shots.push(snapFrame());
      flash();
      await sleep(700);
    }
    finish();
  } finally {
    busy = false;
    if (stream) setButtons(false);
  }
}

// ---------- Menu timer ----------
function closeMenu() {
  $('timer-menu').hidden = true;
  $('btn-timer').setAttribute('aria-expanded', 'false');
}
$('btn-timer').onclick = (e) => {
  e.stopPropagation();
  const m = $('timer-menu');
  m.hidden = !m.hidden;
  $('btn-timer').setAttribute('aria-expanded', String(!m.hidden));
};
$('timer-menu').onclick = (e) => {
  const sec = Number(e.target.dataset.sec);
  if (!sec) return;
  closeMenu();
  snapTimer(sec);
};
document.addEventListener('click', closeMenu);

// ---------- Filter ----------
let filterId = 'none';
let renderJob = 0;
let resultUrl = null;

// Potong selfie ikut nisbah slot (size = piksel output), kemudian kenakan filter.
function filtered(shot, w, h, filter, strength) {
  const c = document.createElement('canvas');
  c.width = Math.round(w); c.height = Math.round(h);
  const x = c.getContext('2d', { willReadFrequently: true });
  const scale = Math.max(c.width / shot.width, c.height / shot.height);
  const dw = shot.width * scale, dh = shot.height * scale;
  x.drawImage(shot, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
  if (filter.fn && strength > 0) {
    const img = x.getImageData(0, 0, c.width, c.height);
    applyFilter(img.data, c.width, c.height, filter, strength);
    x.putImageData(img, 0, 0);
  }
  return c;
}

// Filter dikenakan pada selfie sahaja; bingkai dan kucing kekal asal.
function renderResult() {
  const job = ++renderJob;
  const filter = FILTERS.find((f) => f.id === filterId);
  const strength = Number($('strength').value) / 100;
  const out = document.createElement('canvas');
  out.width = tplImg.naturalWidth; out.height = tplImg.naturalHeight;
  const o = out.getContext('2d');
  o.drawImage(tplImg, 0, 0);
  tpl.slots.forEach((slot, i) => {
    const g = slotGeom(slot);
    const f = filtered(shots[i], g.w, g.h, filter, strength);
    drawIntoSlot(o, slot, f, f.width, f.height, false);
  });
  drawOver(o);
  out.toBlob((blob) => {
    if (job !== renderJob) return; // ada pilihan lebih baru
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl = URL.createObjectURL(blob);
    $('result-img').src = resultUrl;
    $('btn-download').href = resultUrl;
    $('btn-download').download = `polaroid-${tpl.id}-${filterId}-${Date.now()}.png`;
    show('result');
  }, 'image/png');
}

function buildFilterList() {
  const list = $('filter-list');
  list.replaceChildren();
  for (const f of FILTERS) {
    const b = document.createElement('button');
    b.className = 'flt';
    b.setAttribute('aria-pressed', String(f.id === filterId));
    const label = document.createElement('span');
    label.textContent = f.name;
    b.append(filtered(shots[0], 128, 128, f, 1), label);
    b.onclick = () => {
      filterId = f.id;
      list.querySelectorAll('.flt').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $('strength-wrap').hidden = !f.fn;
      renderResult();
    };
    list.appendChild(b);
  }
}

let strengthTimer = 0;
$('strength').oninput = () => {
  clearTimeout(strengthTimer);
  strengthTimer = setTimeout(renderResult, 80);
};

function finish() {
  stopCamera();
  filterId = 'none';
  $('strength').value = 100;
  $('strength-wrap').hidden = true;
  buildFilterList();
  renderResult();
}

$('btn-snap').onclick = snapNow;
$('btn-back').onclick = () => { if (busy) return; stopCamera(); show('pick'); };
$('btn-retake').onclick = () => selectTemplate(tpl);
$('btn-new').onclick = () => show('pick');
