// Setiap template: gambar + senarai slot foto.
// Slot = 4 penjuru [kiriAtas, kananAtas, kananBawah, kiriBawah] dalam piksel gambar asal.
const TEMPLATES = [
  {
    id: 'sketch-trio', name: 'Sketch Trio (3 photos)', src: 'templates/sketch-trio.jpg',
    slots: [
      [[136,179],[379,169],[389,399],[148,405]],
      [[427,371],[661,432],[604,654],[373,591]],
      [[96,653],[338,618],[368,847],[130,874]],
    ],
  },
  {
    id: 'dog-polaroid', name: 'Dog Polaroid', src: 'templates/dog-polaroid.jpg',
    slots: [[[160,310],[571,310],[571,859],[160,859]]],
  },
  {
    id: 'nine-grid', name: 'Nine Grid (9 photos)', src: 'templates/nine-grid.jpg',
    slots: [
      [[49,54],[220,54],[220,284],[49,284]],
      [[276,54],[448,54],[448,284],[276,284]],
      [[503,54],[675,54],[675,284],[503,284]],
      [[49,387],[220,387],[220,617],[49,617]],
      [[276,387],[448,387],[448,617],[276,617]],
      [[503,387],[675,387],[675,617],[503,617]],
      [[49,724],[220,724],[220,954],[49,954]],
      [[276,724],[448,724],[448,954],[276,954]],
      [[503,724],[675,724],[675,954],[503,954]],
    ],
  },
  {
    id: 'plain-polaroid', name: 'Plain Polaroid', src: 'templates/plain-polaroid.jpg',
    slots: [[[80,117],[652,117],[652,879],[80,879]]],
  },
  {
    id: 'six-hearts', name: 'Six Hearts (6 photos)', src: 'templates/six-hearts.jpg',
    slots: [
      [[56,79],[313,79],[313,342],[56,342]],
      [[383,79],[640,79],[640,342],[383,342]],
      [[63,496],[321,496],[321,759],[63,759]],
      [[384,496],[642,496],[642,759],[384,759]],
      [[85,887],[341,887],[341,1151],[85,1151]],
      [[408,897],[664,897],[664,1161],[408,1161]],
    ],
  },
  {
    id: 'classic-square', name: 'Classic Square', src: 'templates/classic-square.jpg',
    slots: [[[94,305],[579,305],[579,796],[94,796]]],
  },
  {
    id: 'pinned-stars', name: 'Pinned Stars (2 photos)', src: 'templates/pinned-stars.jpg',
    slots: [
      [[100,152],[419,100],[489,529],[170,580]],
      [[317,623],[621,673],[553,1081],[248,1030]],
    ],
  },
  {
    id: 'memories-beige', name: 'Memories Beige (4 photos)', src: 'templates/memories-beige.jpg',
    slots: [
      [[80,224],[314,220],[319,524],[85,527]],
      [[379,219],[613,218],[608,520],[374,522]],
      [[86,658],[319,654],[323,955],[90,958]],
      [[380,669],[613,664],[619,966],[386,969]],
    ],
  },
  {
    id: 'pink-heart-polaroid', name: 'Pink Heart Polaroid', src: 'templates/pink-heart-polaroid.jpg',
    slots: [[[77,299],[550,229],[646,856],[170,927]]],
  },
  {
    id: 'cats-valentine', name: 'Cats Valentine (3 photos)', src: 'templates/cats-valentine.jpg',
    slots: [
      [[344,46],[568,46],[568,295],[344,295]],
      [[18,439],[275,439],[275,722],[18,722]],
      [[331,827],[566,827],[566,1088],[331,1088]],
    ],
  },
  {
    id: 'cats-love', name: 'Cats Love (3 photos)', src: 'templates/cats-love.jpg',
    slots: [
      [[421,54],[685,54],[685,324],[421,324]],
      [[83,508],[342,508],[342,796],[83,796]],
      [[363,921],[623,921],[623,1188],[363,1188]],
    ],
  },
  {
    id: 'marmot-love', name: 'Marmot Love (3 photos)', src: 'templates/marmot-love.jpg',
    slots: [
      [[363,89],[657,89],[657,389],[363,389]],
      [[21,423],[322,423],[322,730],[21,730]],
      [[358,831],[651,831],[651,1129],[358,1129]],
    ],
  },
  {
    id: 'snoopy-moments', name: 'Snoopy Moments (2 photos)', src: 'templates/snoopy-moments.jpg',
    slots: [
      [[342,159],[642,200],[588,600],[287,559]],
      [[130,689],[419,673],[443,1058],[148,1076]],
    ],
  },
  {
    id: 'zootopia-orange', name: 'Zootopia Orange (3 photos)', src: 'templates/zootopia-orange.jpg',
    slots: [
      [[38,140],[283,140],[283,433],[38,433]],
      [[283,551],[715,551],[715,820],[283,820]],
      [[27,942],[406,942],[406,1259],[27,1259]],
    ],
  },
  {
    id: 'linen-strip', name: 'Linen Strip (3 photos)', src: 'templates/linen-strip.jpg',
    slots: [
      [[223,104],[527,108],[521,453],[215,450]],
      [[214,487],[521,492],[516,836],[207,832]],
      [[206,870],[515,875],[511,1220],[199,1216]],
    ],
  },
  {
    id: 'city-strip', name: 'City Strip (3 photos)', src: 'templates/city-strip.jpg',
    slots: [
      [[207,166],[569,166],[569,434],[207,434]],
      [[207,489],[569,489],[569,758],[207,758]],
      [[207,813],[569,813],[569,1082],[207,1082]],
    ],
  },
  {
    id: 'birthday-monkey-collage', name: 'Birthday Monkey Collage (5 photos)', src: 'templates/birthday-monkey-collage.jpg',
    slots: [
      [[194,175],[421,236],[380,453],[144,381]],
      [[412,338],[633,324],[656,567],[433,586]],
      [[170,460],[405,495],[373,732],[139,699]],
      [[403,691],[630,673],[656,914],[426,942]],
      [[170,792],[396,832],[364,1049],[139,1009]],
    ],
  },
  {
    id: 'love-note', name: 'Love Note', src: 'templates/love-note.jpg',
    slots: [[[77,259],[633,259],[633,827],[77,827]]],
  },
  {
    id: 'taped-heart', name: 'Taped Heart', src: 'templates/taped-heart.jpg',
    slots: [[[147,119],[490,119],[490,458],[147,458]]],
  },
  {
    id: 'memories', name: 'Memories (3 photos)', src: 'templates/memories.jpg',
    slots: [
      [[79,310],[359,310],[359,690],[79,690]],
      [[368,143],[643,143],[643,515],[368,515]],
      [[326,735],[596,735],[596,1099],[326,1099]],
    ],
  },
  {
    id: 'gold-curtain', name: 'Gold Curtain (4 photos)', src: 'templates/gold-curtain.jpg',
    slots: [
      [[20,98],[271,39],[349,315],[93,385]],
      [[386,212],[644,262],[591,531],[336,486]],
      [[43,515],[299,483],[331,757],[77,793]],
      [[389,718],[642,769],[589,1034],[330,986]],
    ],
  },
  {
    id: 'starry-night', name: 'Starry Night (4 photos)', src: 'templates/starry-night.jpg',
    slots: [
      [[29,111],[277,50],[358,329],[100,400]],
      [[382,288],[639,337],[586,610],[330,563]],
      [[45,602],[300,573],[329,843],[74,875]],
      [[396,744],[653,792],[602,1067],[344,1015]],
    ],
  },
  {
    id: 'seaside', name: 'Seaside (4 photos)', src: 'templates/seaside.jpg',
    slots: [
      [[29,122],[307,57],[392,357],[111,432]],
      [[416,315],[698,361],[636,672],[356,615]],
      [[47,663],[326,628],[363,920],[81,958]],
      [[432,817],[704,866],[644,1167],[374,1124]],
    ],
  },
  {
    id: 'heart-collage', name: 'Heart Collage (4 photos)', src: 'templates/heart-collage.jpg',
    slots: [
      [[19,16],[349,16],[349,319],[19,319]],
      [[19,334],[349,334],[349,637],[19,637]],
      [[19,652],[349,652],[349,955],[19,955]],
      [[19,970],[349,970],[349,1275],[19,1275]],
    ],
  },
  {
    id: 'birthday-monkeys', name: 'Birthday Monkeys', src: 'templates/birthday-monkeys.jpg',
    slots: [[[159,301],[513,301],[513,684],[159,684]]],
  },
  {
    id: 'birthday-party', name: 'Birthday Party', src: 'templates/birthday-party.jpg',
    slots: [[[218,478],[568,478],[568,839],[218,839]]],
  },
  {
    id: 'taped-polaroid', name: 'Taped Polaroid', src: 'templates/taped-polaroid.jpg',
    slots: [[[139,282],[602,282],[602,882],[139,882]]],
  },
  {
    id: 'pink-flower', name: 'Pink Flower', src: 'templates/pink-flower.jpg',
    slots: [[[174,188],[567,188],[567,591],[174,591]]],
  },
  {
    id: 'white-polaroid', name: 'White Polaroid', src: 'templates/white-polaroid.jpg',
    slots: [[[104,246],[570,246],[570,870],[104,870]]],
  },
  {
    id: 'heart-sticker', name: 'Heart Sticker', src: 'templates/heart-sticker.jpg',
    slots: [[[51,131],[289,131],[289,431],[51,431]]],
  },
  {
    id: 'classic-three', name: 'Classic Three (3 photos)', src: 'templates/classic-three.jpg',
    slots: [
      [[59,0],[612,0],[612,318],[59,318]],
      [[59,346],[612,346],[612,721],[59,721]],
      [[59,749],[612,749],[612,1118],[59,1118]],
    ],
  },
  {
    id: 'dark-film', name: 'Dark Film (3 photos)', src: 'templates/dark-film.jpg',
    slots: [
      [[89,34],[588,34],[588,373],[89,373]],
      [[89,420],[588,420],[588,767],[89,767]],
      [[89,817],[588,817],[588,1153],[89,1153]],
    ],
  },
  {
    id: 'minions-duo', name: 'Minions Duo (3 photos)', src: 'templates/minions-duo.jpg',
    slots: [
      [[0,0],[369,0],[369,406],[0,406]],
      [[0,432],[369,432],[369,842],[0,842]],
      [[0,864],[369,864],[369,1274],[0,1274]],
    ],
  },
  {
    id: 'meme-duo', name: 'Meme Duo (4 photos)', src: 'templates/meme-duo.jpg',
    slots: [
      [[34,0],[300,0],[300,318],[34,318]],
      [[34,319],[300,319],[300,679],[34,679]],
      [[34,680],[300,680],[300,1037],[34,1037]],
      [[34,1038],[300,1038],[300,1308],[34,1308]],
    ],
  },
  {
    id: 'silly-duo', name: 'Silly Duo (4 photos)', src: 'templates/silly-duo.jpg',
    slots: [
      [[67,3],[379,3],[379,315],[67,315]],
      [[67,328],[379,328],[379,638],[67,638]],
      [[67,653],[379,653],[379,966],[67,966]],
      [[67,978],[379,978],[379,1290],[67,1290]],
    ],
  },
  {
    id: 'two-polaroids', name: 'Two Polaroids (2 photos)', src: 'templates/two-polaroids.jpg',
    slots: [
      // clip: foto kiri sebahagiannya ditindih kad kanan.
      Object.assign([[70,235],[364,214],[384,607],[98,628]], {
        clip: [[70,235],[364,214],[376,390],[356,608],[98,628]],
      }),
      [[412,287],[691,318],[655,696],[374,675]],
    ],
  },
  {
    id: 'meme', name: 'Meme (4 photos)', src: 'templates/meme.jpg',
    slots: [
      [[6,39],[350,39],[350,301],[6,301]],
      [[6,319],[350,319],[350,581],[6,581]],
      [[6,604],[350,604],[350,867],[6,867]],
      [[6,888],[350,888],[350,1148],[6,1148]],
    ],
  },
  {
    id: 'hama', name: 'Hama Film (4 photos)', src: 'templates/hama.jpg',
    slots: [
      [[19,187],[352,187],[352,425],[19,425]],
      [[19,432],[352,432],[352,669],[19,669]],
      [[19,676],[352,676],[352,914],[19,914]],
      [[19,921],[352,921],[352,1159],[19,1159]],
    ],
  },
  {
    id: 'minions', name: 'Minions (4 photos)', src: 'templates/minions.jpg',
    slots: [
      [[39,11],[368,11],[368,280],[39,280]],
      [[39,280],[368,280],[368,548],[39,548]],
      [[39,548],[368,548],[368,816],[39,816]],
      [[39,816],[368,816],[368,1086],[39,1086]],
    ],
  },
  {
    id: 'cat-film', name: 'Cat Film (4 photos)', src: 'templates/cat-film.jpg',
    slots: [
      [[31,179],[337,179],[337,402],[31,402]],
      [[31,413],[337,413],[337,636],[31,636]],
      [[31,647],[337,647],[337,870],[31,870]],
      [[31,880],[337,880],[337,1105],[31,1105]],
    ],
  },
  {
    id: 'monkey', name: 'Monkey (4 photos)', src: 'templates/monkey.jpg',
    slots: [
      [[0,0],[368,0],[368,327],[0,327]],
      [[0,327],[368,327],[368,654],[0,654]],
      [[0,654],[368,654],[368,981],[0,981]],
      [[0,981],[368,981],[368,1308],[0,1308]],
    ],
  },
  {
    id: 'zootopia', name: 'Zootopia (4 photos)', src: 'templates/zootopia.jpg',
    slots: [
      [[8,19],[362,19],[362,251],[8,251]],
      [[8,257],[362,257],[362,489],[8,489]],
      [[8,495],[362,495],[362,727],[8,727]],
      [[8,733],[362,733],[362,965],[8,965]],
    ],
  },
  {
    id: 'lace', name: 'Lace (3 photos)', src: 'templates/lace-strip.jpg',
    slots: [
      [[170,97],[497,147],[468,380],[137,327]],
      [[190,495],[512,483],[522,708],[198,718]],
      [[165,882],[500,808],[530,1036],[195,1110]],
    ],
  },
  {
    id: 'vintage', name: 'Vintage', src: 'templates/vintage-white.png',
    slots: [[[209,122],[1033,122],[1033,967],[209,967]]],
  },
  {
    id: 'heart', name: 'Heart', src: 'templates/heart.jpg',
    slots: [[[158,167],[583,167],[583,603],[158,603]]],
  },
  {
    id: 'cats-a', name: 'Cats A (4 photos)', src: 'templates/cats-right.jpg',
    slots: [
      [[369,0],[736,0],[736,246],[369,246]],
      [[369,246],[736,246],[736,491],[369,491]],
      [[369,491],[736,491],[736,737],[369,737]],
      [[369,737],[736,737],[736,981],[369,981]],
    ],
  },
  {
    id: 'cats-b', name: 'Cats B (4 photos)', src: 'templates/cats-left.jpg',
    slots: [
      [[47,0],[628,0],[628,492],[47,492]],
      [[47,492],[628,492],[628,1008],[47,1008]],
      [[47,1008],[628,1008],[628,1524],[47,1524]],
      [[47,1524],[628,1524],[628,2048],[47,2048]],
    ],
  },
  {
    id: 'snoopy', name: 'Snoopy (2 photos)', src: 'templates/snoopy.jpg',
    slots: [
      [[258,196],[606,218],[583,567],[236,544]],
      [[40,660],[398,631],[428,990],[69,1019]],
    ],
  },
  {
    id: 'strip-bw', name: 'Classic Strip (4 photos)', src: 'templates/strip-bw.jpg',
    slots: [
      [[168,61],[569,61],[569,328],[168,328]],
      [[168,367],[569,367],[569,634],[168,634]],
      [[168,674],[569,674],[569,941],[168,941]],
      [[168,980],[569,980],[569,1247],[168,1247]],
    ],
  },
  {
    id: 'strip-white', name: 'White Strip (3 photos)', src: 'templates/strip-white.jpg',
    slots: [
      [[48,28],[614,28],[614,315],[48,315]],
      [[48,338],[614,338],[614,626],[48,626]],
      [[48,649],[614,649],[614,924],[48,924]],
    ],
  },
  {
    id: 'camera', name: 'Camera (2 photos)', src: 'templates/camera.jpg',
    slots: [
      [[244,490],[453,490],[453,716],[244,716]],
      [[243,734],[453,734],[453,959],[243,959]],
    ],
  },
  {
    id: 'vinyl', name: 'Vinyl (3 photos)', src: 'templates/vinyl.jpg',
    slots: [
      [[179,93],[421,36],[483,286],[237,345]],
      [[413,355],[639,434],[559,667],[331,590]],
      [[201,763],[448,708],[504,962],[256,1016]],
    ],
  },
  {
    id: 'film', name: 'Film (4 photos)', src: 'templates/film.jpg',
    slots: [
      [[94,320],[342,320],[342,505],[94,505]],
      [[94,527],[342,527],[342,713],[94,713]],
      [[94,736],[342,736],[342,922],[94,922]],
      [[94,944],[342,944],[342,1130],[94,1130]],
    ],
  },
  {
    id: 'collage', name: 'Collage (4 photos)', src: 'templates/collage.jpg',
    over: [[250,336,17,136]], // tepi bingkai yang bertindih di atas slot: [x,y,lebar,tinggi]
    slots: [
      [[251,111],[604,111],[604,471],[251,471]],
      [[21,354],[249,354],[249,586],[21,586]],
      [[438,533],[665,533],[665,765],[438,765]],
      [[91,661],[420,661],[420,997],[91,997]],
    ],
  },
  {
    id: 'postcard', name: 'Postcard (2 photos)', src: 'templates/postcard.jpg',
    slots: [
      [[275,325],[736,268],[736,620],[317,669]],
      [[126,702],[617,771],[569,1119],[77,1050]],
    ],
  },
  {
    id: 'stickers', name: 'Stickers (6 photos)', src: 'templates/stickers.jpg',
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
    id: 'strip-clean', name: 'Minimal Strip (4 photos)', src: 'templates/strip-clean-white.png',
    slots: [
      [[318,159],[608,159],[608,427],[318,427]],
      [[318,463],[608,463],[608,730],[318,730]],
      [[318,766],[608,766],[608,1033],[318,1033]],
      [[318,1069],[608,1069],[608,1337],[318,1337]],
    ],
  },
  {
    id: 'snoopy-film', name: 'Snoopy Film (5 photos)', src: 'templates/snoopy-film.jpg',
    slots: [
      [[256,337],[433,337],[433,483],[256,483]],
      [[256,497],[433,497],[433,645],[256,645]],
      [[256,661],[433,661],[433,807],[256,807]],
      [[256,821],[433,821],[433,972],[256,972]],
      [[256,987],[433,987],[433,1137],[256,1137]],
    ],
  },
  {
    id: 'star', name: 'Red Star (3 photos)', src: 'templates/star.jpg',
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

function syncEditorViewport() {
  const height = Math.round(window.visualViewport?.height || window.innerHeight);
  document.documentElement.style.setProperty('--editor-vh', `${height}px`);
  document.body.classList.toggle('short-editor', height < 500);
}
syncEditorViewport();
window.visualViewport?.addEventListener('resize', syncEditorViewport);
window.addEventListener('resize', syncEditorViewport);

let tpl = null;        // template dipilih
let tplImg = null;     // HTMLImageElement
let shots = [];        // satu untuk setiap slot; null = belum diambil
let retake = null;     // {i, shot} semasa ulang satu gambar
let facing = 'user';   // 'user' = depan, 'environment' = belakang
let flashEnabled = false;
let timerSeconds = 0;
let camSession = 0;
let stream = null;
let busy = false;
let raf = 0;

function show(name) {
  document.body.classList.toggle('editing', name === 'result');
  document.body.classList.toggle('camera-screen', name === 'camera');
  if ($('screen-' + name).classList.contains('active')) return;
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
$('template-count').textContent = `${TEMPLATES.length} FRAMES`;

function loadImage(src) {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

// Slot kosong seterusnya (-1 kalau semua dah penuh).
const nextSlot = () => shots.findIndex((s) => !s);

async function selectTemplate(t) {
  tpl = t;
  tplImg = await loadImage(t.src);
  canvas.width = tplImg.naturalWidth;
  canvas.height = tplImg.naturalHeight;
  shots = Array(t.slots.length).fill(null);
  retake = null;
  resetEdits();
  openCamera();
}

function openCamera() {
  busy = false;
  $('countdown').hidden = true;
  $('flash').hidden = true;
  $('btn-back').textContent = retake ? '← Back to result' : '← Back to frames';
  show('camera');
  updateInfo();
  render(ctx, false);
  startCamera();
}

function updateInfo() {
  $('shot-info').textContent = tpl.slots.length > 1 && nextSlot() >= 0
    ? `Photo ${nextSlot() + 1} of ${tpl.slots.length}` : '';
}

// ---------- Camera ----------
async function startCamera() {
  stopCamera();
  const session = camSession;
  $('cam-error').hidden = true;
  setButtons(false);
  try {
    const s = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 1280 } },
      audio: false,
    });
    // pengguna dah keluar / tukar kamera semasa menunggu
    if (session !== camSession) { s.getTracks().forEach((t) => t.stop()); return; }
    stream = s;
    video.srcObject = s;
    await video.play();
    if (session !== camSession) return;
    loop();
    const cams = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput');
    $('btn-flip').hidden = cams.length < 2;
  } catch (e) {
    if (session !== camSession) return;
    $('cam-error').textContent = 'Could not open the camera. Allow camera access or upload a photo. (' + e.name + ')';
    $('cam-error').hidden = false;
    $('btn-snap').disabled = $('btn-timer').disabled = true;
  }
}

function stopCamera() {
  camSession++;
  cancelAnimationFrame(raf);
  $('capture-light').hidden = true;
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null;
  video.srcObject = null;
}

// Camera depan dicerminkan macam selfie; kamera belakang tidak.
function isMirrored() {
  const setting = stream?.getVideoTracks()[0]?.getSettings().facingMode;
  return (setting || facing) !== 'environment';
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

// Compose a slot on its own canvas, then mask it to the frame shape.
// This avoids Safari losing the clip when a camera frame is drawn.
const slotLayer = document.createElement('canvas');
function paintSlot(c, slot, paint) {
  const xs = slot.map((p) => p[0]), ys = slot.map((p) => p[1]);
  const left = Math.floor(Math.min(...xs)) - 1;
  const top = Math.floor(Math.min(...ys)) - 1;
  slotLayer.width = Math.ceil(Math.max(...xs)) - left + 1;
  slotLayer.height = Math.ceil(Math.max(...ys)) - top + 1;
  const layer = slotLayer.getContext('2d');
  paint(layer, left, top);
  layer.setTransform(1, 0, 0, 1, 0, 0);
  layer.globalCompositeOperation = 'destination-in';
  layer.fillStyle = '#000';
  layer.beginPath();
  (slot.clip || slot).forEach(([x, y], i) => i ? layer.lineTo(x - left, y - top) : layer.moveTo(x - left, y - top));
  layer.closePath();
  layer.fill();
  c.drawImage(slotLayer, left, top);
}

// Slot kosong: tutup gambar asal dalam template dengan latar kosong + nombor slot.
function drawPlaceholder(c, slot, n) {
  const g = slotGeom(slot);
  paintSlot(c, slot, (layer, left, top) => {
    layer.fillStyle = '#241a1d';
    layer.fillRect(0, 0, slotLayer.width, slotLayer.height);
    layer.translate(g.cx - left, g.cy - top);
    layer.rotate(g.ang);
    layer.fillStyle = 'rgba(245,236,230,.35)';
    layer.font = `600 ${Math.round(Math.min(g.w, g.h) * 0.3)}px system-ui, sans-serif`;
    layer.textAlign = 'center';
    layer.textBaseline = 'middle';
    layer.fillText(String(n), 0, 0);
  });
}

// Lukis sumber (video/canvas) ke dalam slot quad: cover-fit, diputar ikut sudut slot.
function drawIntoSlot(c, slot, src, sw, sh, mirror) {
  const g = slotGeom(slot);
  // Cover the entire quad in its rotated coordinate space. Using the average
  // edge lengths leaves uncovered corners on trapezoid and perspective slots.
  const cos = Math.cos(g.ang), sin = Math.sin(g.ang);
  const corners = slot.map(([x, y]) => {
    const dx = x - g.cx, dy = y - g.cy;
    return [dx * cos + dy * sin, dy * cos - dx * sin];
  });
  const xs = corners.map(([x]) => x), ys = corners.map(([, y]) => y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const centerX = (minX + maxX) / 2, centerY = (minY + maxY) / 2;
  const scale = Math.max((maxX - minX + 2) / sw, (maxY - minY + 2) / sh);
  const dw = sw * scale, dh = sh * scale;
  paintSlot(c, slot, (layer, left, top) => {
    layer.translate(g.cx - left, g.cy - top);
    layer.rotate(g.ang);
    if (mirror) layer.scale(-1, 1);
    layer.drawImage(src, (mirror ? -centerX : centerX) - dw / 2, centerY - dh / 2, dw, dh);
  });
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
    // Belum giliran: biarkan gambar asal template. Template 1 gambar terus ke slot snap.
    if (i !== nextSlot()) return;
    drawPlaceholder(c, slot, i + 1);
    if (withLive && video.videoWidth) {
      const f = grabFrame();
      drawIntoSlot(c, slot, f, f.width, f.height, isMirrored());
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
  // Simpan frame video ke canvas sendiri.
  const c = document.createElement('canvas');
  const f = grabFrame();
  c.width = f.width; c.height = f.height;
  const x = c.getContext('2d');
  if (isMirrored()) { x.translate(c.width, 0); x.scale(-1, 1); }
  x.drawImage(f, 0, 0);
  return c;
}

function setButtons(disabled) {
  $('btn-snap').disabled = disabled;
  $('btn-timer').disabled = disabled;
  $('btn-gallery').disabled = disabled;
  $('btn-flip').disabled = disabled;
  $('btn-flash').disabled = disabled;
  if (disabled) closeMenu();
}

function flash() {
  const f = $('flash');
  f.hidden = false; f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '';
  setTimeout(() => (f.hidden = true), 400);
}

function updateFlashButton() {
  $('btn-flash').textContent = flashEnabled ? 'Flash on' : 'Flash off';
  $('btn-flash').setAttribute('aria-pressed', String(flashEnabled));
}

// Rear cameras can expose a hardware torch. Front cameras use the display.
async function setTorch(on) {
  const track = stream?.getVideoTracks()[0];
  try {
    if (!track?.getCapabilities?.().torch) return false;
    await track.applyConstraints({ advanced: [{ torch: on }] });
    return true;
  } catch { return false; }
}

async function captureFrame() {
  if (!flashEnabled) return snapFrame();
  const rear = !isMirrored();
  const torch = rear && await setTorch(true);
  const light = $('capture-light');
  if (!torch) light.hidden = false;
  try {
    await sleep(220);
    return snapFrame();
  } finally {
    light.hidden = true;
    if (torch) await setTorch(false);
  }
}

// Snap terus: satu tekan = satu gambar (isi slot kosong seterusnya).
async function snapNow() {
  if (busy || !video.videoWidth) return;
  busy = true; setButtons(true);
  shots[nextSlot()] = await captureFrame();
  flash();
  updateInfo();
  await sleep(350);
  busy = false;
  if (nextSlot() < 0) finish(); else setButtons(false);
}

// Timer: kira mundur `sec` saat sebelum setiap gambar, sampai semua slot penuh.
async function snapTimer(sec) {
  if (busy || !video.videoWidth) return;
  busy = true; setButtons(true);
  try {
    while (nextSlot() >= 0) {
      updateInfo();
      await countdown(sec);
      shots[nextSlot()] = await captureFrame();
      flash();
      await sleep(700);
    }
    finish();
  } finally {
    busy = false;
    if (stream) setButtons(false);
  }
}

// ---------- Galeri ----------
// Kecilkan gambar besar supaya telefon tak kehabisan memori.
async function fileToShot(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function addFromGallery(files) {
  if (busy || !files.length) return;
  busy = true; setButtons(true);
  $('cam-error').hidden = true;
  const session = camSession;
  for (const file of files) {
    if (nextSlot() < 0) break;
    try {
      const shot = await fileToShot(file);
      if (session !== camSession) return;
      shots[nextSlot()] = shot;
    } catch {
      $('cam-error').textContent = 'Could not open that image. Try a JPG or PNG.';
      $('cam-error').hidden = false;
    }
  }
  busy = false;
  updateInfo();
  render(ctx, !!stream);
  if (nextSlot() < 0) finish();
  else {
    setButtons(false);
    if (!stream) $('btn-snap').disabled = $('btn-timer').disabled = true;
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
  const option = e.target.closest('[data-sec]');
  if (!option) return;
  timerSeconds = Number(option.dataset.sec);
  $('btn-timer').innerHTML = `Timer${timerSeconds ? ` ${timerSeconds}s` : ''} <span aria-hidden="true">⌄</span>`;
  closeMenu();
};
document.addEventListener('click', closeMenu);

// ---------- Filter ----------
let filterId = 'none';
let renderJob = 0;
let resultUrl = null;
let base = null;       // template + selfie berfilter, belum ada teks
let textPos = null;    // {x, y} sebagai pecahan 0..1 daripada saiz gambar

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
function composeBase() {
  const filter = FILTERS.find((f) => f.id === filterId);
  const strength = Number($('strength').value) / 100;
  base = document.createElement('canvas');
  base.width = tplImg.naturalWidth; base.height = tplImg.naturalHeight;
  const o = base.getContext('2d');
  o.drawImage(tplImg, 0, 0);
  tpl.slots.forEach((slot, i) => {
    const g = slotGeom(slot);
    const f = filtered(shots[i], g.w, g.h, filter, strength);
    drawIntoSlot(o, slot, f, f.width, f.height, false);
  });
  drawOver(o);
}

// ---------- Teks & tarikh ----------
const FONTS = {
  plain: '600 SIZEpx system-ui, sans-serif',
  hand: 'SIZEpx "Bradley Hand", "Segoe Script", "Dancing Script", cursive',
  classic: 'italic SIZEpx Georgia, "Times New Roman", serif',
};

function textLines() {
  const lines = [];
  const text = $('text-input').value.trim();
  if (text) lines.push({ text, scale: 1 });
  const d = $('date-input').value;
  if ($('date-on').checked && d) {
    const [y, m, day] = d.split('-').map(Number);
    lines.push({
      text: new Date(y, m - 1, day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      scale: text ? 0.65 : 1,
    });
  }
  return lines;
}

function drawText(c) {
  const lines = textLines();
  if (!lines.length) return null;
  const W = c.canvas.width, H = c.canvas.height;
  let size = W * Number($('text-size').value) / 100;
  const font = (s) => FONTS[$('text-font').value].replace('SIZE', Math.round(s));
  // kecilkan kalau teks lebih lebar daripada gambar
  const widest = Math.max(...lines.map((l) => { c.font = font(size * l.scale); return c.measureText(l.text).width; }));
  if (widest > W * 0.94) size *= (W * 0.94) / widest;
  const height = lines.reduce((sum, l) => sum + size * l.scale * 1.25, 0);
  const width = Math.min(widest, W * 0.94);
  const pos = textPos || { x: 0.5, y: 1 - (height / 2) / H - 0.02 };
  const x = Math.min(Math.max(pos.x * W, width / 2), W - width / 2);
  const top = Math.min(Math.max(pos.y * H - height / 2, 0), H - height);

  let color = $('text-color').value;
  if (color === 'auto') {
    // putih atas latar gelap, hitam atas latar cerah
    const d = c.getImageData(x - width / 2, top, Math.max(1, width), Math.max(1, height)).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    color = sum / (d.length / 4) > 140 ? '#1b1113' : '#ffffff';
  }
  c.save();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.lineJoin = 'round';
  c.strokeStyle = color === '#1b1113' ? 'rgba(255,255,255,.75)' : 'rgba(0,0,0,.45)';
  c.fillStyle = color;
  let y = top;
  for (const l of lines) {
    const s = size * l.scale;
    c.font = font(s);
    c.lineWidth = s * 0.1;
    c.strokeText(l.text, x, y + s * 0.625);
    c.fillText(l.text, x, y + s * 0.625);
    y += s * 1.25;
  }
  c.restore();
  // kotak teks sebagai pecahan saiz gambar, untuk pemegang seret
  return { x: (x - width / 2) / W, y: top / H, w: width / W, h: height / H };
}

function placeHandle(box) {
  const el = $('text-handle');
  el.hidden = !box;
  if (!box) return;
  el.style.left = box.x * 100 + '%';
  el.style.top = box.y * 100 + '%';
  el.style.width = box.w * 100 + '%';
  el.style.height = box.h * 100 + '%';
}

function renderResult(recompose = true) {
  const job = ++renderJob;
  if (recompose || !base) composeBase();
  const out = document.createElement('canvas');
  out.width = base.width; out.height = base.height;
  const o = out.getContext('2d', { willReadFrequently: true });
  o.drawImage(base, 0, 0);
  const box = drawText(o);
  out.toBlob((blob) => {
    if (job !== renderJob) return; // ada pilihan lebih baru
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl = URL.createObjectURL(blob);
    $('result-img').onload = () => { if (!drag) $('drag-canvas').hidden = true; };
    $('result-img').src = resultUrl;
    placeHandle(box);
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

let editTimer = 0;
function scheduleRender(recompose) {
  clearTimeout(editTimer);
  editTimer = setTimeout(() => renderResult(recompose), 120);
}
$('strength').oninput = () => scheduleRender(true);
for (const id of ['text-input', 'date-on', 'date-input', 'text-font', 'text-color', 'text-size']) {
  $(id).addEventListener('input', () => scheduleRender(false));
}

// Seret teks: lukis terus pada canvas sementara supaya licin, encode PNG bila dilepaskan.
let drag = null; // beza antara jari dan pusat teks (pecahan)
function drawDrag() {
  const c = $('drag-canvas');
  if (c.width !== base.width || c.height !== base.height) { c.width = base.width; c.height = base.height; }
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(base, 0, 0);
  placeHandle(drawText(x));
  c.hidden = false;
}
const pointerPos = (e) => {
  const r = $('result-img').getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
};
$('text-handle').onpointerdown = (e) => {
  e.preventDefault();
  e.currentTarget.setPointerCapture(e.pointerId);
  const p = pointerPos(e), h = e.currentTarget;
  const cx = (h.offsetLeft + h.offsetWidth / 2) / $('result-img').clientWidth;
  const cy = (h.offsetTop + h.offsetHeight / 2) / $('result-img').clientHeight;
  drag = { dx: cx - p.x, dy: cy - p.y };
};
$('text-handle').onpointermove = (e) => {
  if (!drag) return;
  const p = pointerPos(e);
  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  textPos = { x: clamp(p.x + drag.dx), y: clamp(p.y + drag.dy) };
  drawDrag();
};
$('text-handle').onpointerup = $('text-handle').onpointercancel = () => {
  if (!drag) return;
  drag = null;
  renderResult(false);
};

// Garisan hanya nampak bila teks dipilih; tekan di luar untuk preview bersih.
// Pemegang tu kekal ada (tak nampak), jadi teks masih boleh terus diseret.
const selectText = (on) => $('text-handle').classList.toggle('selected', on);
document.addEventListener('pointerdown', (e) => selectText(e.target === $('text-handle')));
for (const id of ['text-input', 'date-on', 'date-input', 'text-font', 'text-color', 'text-size']) {
  $(id).addEventListener('input', () => selectText(true));
}

function resetEdits() {
  closePanel();
  filterId = 'none';
  textPos = null;
  base = null;
  drag = null;
  $('text-handle').hidden = true;
  $('drag-canvas').hidden = true;
  $('strength').value = 100;
  $('strength-wrap').hidden = true;
  $('text-input').value = '';
  $('date-on').checked = false;
  const now = new Date();
  $('date-input').value = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, '0')).join('-');
}

// ---------- Ulang satu gambar ----------
function buildRetakeList() {
  const list = $('retake-list');
  list.replaceChildren();
  tpl.slots.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'retake-thumb';
    b.type = 'button';
    const thumb = document.createElement('canvas');
    thumb.width = thumb.height = 80;
    const x = thumb.getContext('2d');
    const shot = shots[i];
    const scale = Math.max(80 / shot.width, 80 / shot.height);
    x.drawImage(shot, (80 - shot.width * scale) / 2, (80 - shot.height * scale) / 2, shot.width * scale, shot.height * scale);
    const number = document.createElement('span');
    number.textContent = `Photo ${i + 1}`;
    b.append(thumb, number);
    b.setAttribute('aria-label', `Retake photo ${i + 1}`);
    b.onclick = () => {
      retake = { i, shot: shots[i] };
      shots[i] = null;
      openCamera();
    };
    list.appendChild(b);
  });
}

let activeTool = null;
let panelTimer = 0;
function closePanel() {
  activeTool = null;
  $('screen-result').classList.remove('panel-open');
  const shell = $('edit-panel-shell');
  shell.classList.remove('is-open');
  document.querySelectorAll('.tool-button').forEach((b) => {
    b.classList.remove('is-active');
    b.setAttribute('aria-expanded', 'false');
  });
  clearTimeout(panelTimer);
  panelTimer = setTimeout(() => {
    if (!activeTool) document.querySelectorAll('.edit-panel').forEach((p) => p.hidden = true);
  }, 200);
}
function setTool(name) {
  if (activeTool === name) { closePanel(); return; }
  clearTimeout(panelTimer);
  activeTool = name;
  $('screen-result').classList.add('panel-open');
  document.querySelectorAll('.edit-panel').forEach((p) => p.hidden = p.id !== 'panel-' + name);
  document.querySelectorAll('.tool-button').forEach((b) => {
    const selected = b.dataset.tool === name;
    b.classList.toggle('is-active', selected);
    b.setAttribute('aria-expanded', String(selected));
  });
  $('edit-panel-shell').classList.add('is-open');
}
document.querySelectorAll('.tool-button').forEach((b) => b.onclick = () => setTool(b.dataset.tool));

// Filter dan teks kekal bila ulang satu gambar.
function finish() {
  stopCamera();
  retake = null;
  closePanel();
  buildFilterList();
  buildRetakeList();
  renderResult();
}

function takePhoto() {
  if (timerSeconds) snapTimer(timerSeconds);
  else snapNow();
}
$('btn-snap').onclick = takePhoto;
document.addEventListener('keydown', (e) => {
  if (!['AudioVolumeUp', 'AudioVolumeDown', 'VolumeUp', 'VolumeDown'].includes(e.code) &&
      !['AudioVolumeUp', 'AudioVolumeDown', 'VolumeUp', 'VolumeDown'].includes(e.key)) return;
  if (e.repeat || !$('screen-camera').classList.contains('active') || busy ||
      $('btn-snap').disabled || document.querySelector('dialog[open]')) return;
  e.preventDefault();
  takePhoto();
});
$('btn-flash').onclick = () => { flashEnabled = !flashEnabled; updateFlashButton(); };
updateFlashButton();
$('btn-gallery').onclick = () => $('file-input').click();
$('file-input').onchange = (e) => {
  const files = [...e.target.files];
  e.target.value = '';
  addFromGallery(files);
};
$('btn-flip').onclick = () => {
  if (busy) return;
  facing = facing === 'user' ? 'environment' : 'user';
  startCamera();
};
$('btn-back').onclick = () => {
  if (busy) return;
  if (retake) { shots[retake.i] = retake.shot; finish(); return; }
  stopCamera();
  show('pick');
};
$('btn-result-back').onclick = () => { closePanel(); show('pick'); };
$('btn-reset-open').onclick = () => $('reset-dialog').showModal();
$('btn-retake').onclick = () => { shots.fill(null); retake = null; resetEdits(); openCamera(); };
