import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const FOTOS_DIR = path.join(PUBLIC_DIR, 'fotos');
const AUDIO_DIR = path.join(PUBLIC_DIR, 'audio');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'assetsManifest.json');

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);
const AUDIO_EXTS = new Set(['.mp3', '.wav', '.ogg', '.m4a']);

const CANONICAL_CHARACTERS = [
  'bruno',
  'shirley',
  'fernanda',
  'edson',
  'miguel',
  'goretti',
  'irani',
  'renan',
  'moises',
  'carla',
  'jaquinson',
  'thaise',
  'laize',
  'max',
  'alessandra',
  'karina',
  'zenaide',
  'jefferson',
];

const EVENT_KEYS = [
  '02_fevereiro_carnaval',
  '03_marco_jornada',
  '04_abril_aniversario',
  '05_maio_eventos',
  '06_junho_festas',
  '07_julho_estrada',
  '08_agosto_eventos',
  '09_setembro_exposaj',
  '10_outubro_eventos',
  '11_novembro_senac80',
  '12_dezembro_final',
];

const SUB_EVENT_KEYS = [
  'carnaval',
  'marco',
  'abril_aniversario',
  'mocao_aplauso',
  'maio_maratona',
  'maio_maes',
  'junho_sao_joao_copa',
  'junho_formatura_rh',
  'julho_carreta_taperoa',
  'agosto_lilas',
  'setembro_exposaj',
  'setembro_merendeiras',
  'outubro_cuidado',
  'outubro_zenaide',
  'outubro_despedidas',
  'novembro_senac80',
  'novembro_fernanda',
  'dezembro_formatura_dev',
  'dezembro_confraternizacao',
];

const AUDIO_SLOTS = {
  trilha: [
    'alegre',
    'suave',
    'bahia-dinamica',
    'v5-sitcom',
    'v5-carnaval',
    'v5-chase',
    'v5-forro',
    'v5-tiptoe',
    'v5-bossa',
    'v5-emocao',
    'v5-festa',
  ],
  sfx: [
    'manobra',
    'buzina',
    'freio',
    'fanfarra',
    'aplausos',
    'whoosh',
    'pitstop',
    'plim',
    'trombone',
    'risadas',
    'fogos',
    'sirene_pf',
    'pop',
    'record_scratch',
    'apito_carnaval',
    'boing',
    'ba_dum_tss',
  ],
  falas: ['seu_edson', 'seu_miguel'],
};

function normalizeText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function toPosixRelative(absPath) {
  return path.relative(PUBLIC_DIR, absPath).split(path.sep).join('/');
}

function listFilesRecursive(dirPath, allowedExts) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  const results = [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(fullPath, allowedExts));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (allowedExts.has(ext)) {
        results.push(fullPath);
      }
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function uniqueSorted(items) {
  return Array.from(new Set(items)).sort((a, b) => a.localeCompare(b));
}

function matchCharacterId(filename) {
  let stem = normalizeText(path.basename(filename, path.extname(filename)))
    .replace(/\.(png|jpg|jpeg|webp)$/i, '')
    .replace(/^(seu_|dona_)/, '');

  if (stem === 'jeferson' || stem.startsWith('jeferson_') || stem.startsWith('jeferson-')) {
    stem = stem.replace(/^jeferson/, 'jefferson');
  }
  if (stem === 'shirlei' || stem.startsWith('shirlei_') || stem.startsWith('shirlei-')) {
    stem = stem.replace(/^shirlei/, 'shirley');
  }

  for (const id of CANONICAL_CHARACTERS) {
    if (stem === id || stem.startsWith(`${id}_`) || stem.startsWith(`${id}-`) || stem.includes(id)) {
      return id;
    }
  }
  return stem.replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
}

function classifyFolderToEvents(folderName) {
  const norm = normalizeText(folderName);
  const matchedEvents = [];
  const matchedSubEvents = [];

  if (norm === '02_fevereiro_carnaval' || norm.includes('fevereiro') || norm.includes('carnaval')) {
    matchedEvents.push('02_fevereiro_carnaval');
    matchedSubEvents.push('carnaval');
  }
  if (norm === '03_marco_jornada' || norm === 'marco' || norm.startsWith('marco_') || norm.includes('jornada')) {
    matchedEvents.push('03_marco_jornada');
    matchedSubEvents.push('marco');
  }
  if (norm === '04_abril_aniversario' || norm.includes('abril') || norm.includes('aniversario da unidade')) {
    matchedEvents.push('04_abril_aniversario');
    matchedSubEvents.push('abril_aniversario');
  }
  if (norm.includes('mocao de aplauso')) {
    matchedEvents.push('04_abril_aniversario');
    matchedEvents.push('05_maio_eventos');
    matchedSubEvents.push('mocao_aplauso');
  }
  if (
    norm === '05_maio_eventos' ||
    (norm.includes('maio') && !norm.includes('formatura de rh') && !norm.includes('carreta taperoa') && !norm.includes('mocao de aplauso'))
  ) {
    matchedEvents.push('05_maio_eventos');
    if (norm.includes('maratona')) matchedSubEvents.push('maio_maratona');
    if (norm.includes('maes')) matchedSubEvents.push('maio_maes');
  }
  if (
    norm === '06_junho_festas' ||
    norm.includes('junho') ||
    norm.includes('sao joao') ||
    norm.includes('copa') ||
    norm.includes('formatura de rh')
  ) {
    matchedEvents.push('06_junho_festas');
    if (norm.includes('formatura de rh')) {
      matchedSubEvents.push('junho_formatura_rh');
    } else {
      matchedSubEvents.push('junho_sao_joao_copa');
    }
  }
  if (
    norm === '07_julho_estrada' ||
    norm.includes('julho') ||
    norm.includes('carreta taperoa') ||
    norm.includes('taperoa') ||
    norm.includes('nilo pecanha')
  ) {
    matchedEvents.push('07_julho_estrada');
    matchedSubEvents.push('julho_carreta_taperoa');
  }
  if (norm === '08_agosto_eventos' || norm.includes('agosto')) {
    matchedEvents.push('08_agosto_eventos');
    matchedSubEvents.push('agosto_lilas');
  }
  if (
    norm === '09_setembro_exposaj' ||
    norm.includes('setembro') ||
    norm.includes('exposaj') ||
    norm.includes('merendeiras')
  ) {
    matchedEvents.push('09_setembro_exposaj');
    if (norm.includes('merendeiras')) {
      matchedSubEvents.push('setembro_merendeiras');
    } else {
      matchedSubEvents.push('setembro_exposaj');
    }
  }
  if (
    norm === '10_outubro_eventos' ||
    norm.includes('outubro') ||
    norm.includes('semana do cuidado') ||
    norm.includes('zenaide') ||
    norm.includes('despedida')
  ) {
    matchedEvents.push('10_outubro_eventos');
    if (norm.includes('cuidado')) matchedSubEvents.push('outubro_cuidado');
    if (norm.includes('zenaide')) matchedSubEvents.push('outubro_zenaide');
    if (norm.includes('despedida')) matchedSubEvents.push('outubro_despedidas');
  }
  if (
    norm === '11_novembro_senac80' ||
    norm.includes('novembro') ||
    (norm.includes('senac 80') && !norm.includes('marco')) ||
    norm.includes('cidada amargosense') ||
    norm.includes('convenio valenca')
  ) {
    matchedEvents.push('11_novembro_senac80');
    if (norm.includes('amargosense')) {
      matchedSubEvents.push('novembro_fernanda');
    } else {
      matchedSubEvents.push('novembro_senac80');
    }
  }
  if (
    norm === '12_dezembro_final' ||
    norm.includes('dezembro') ||
    norm.includes('confraternizacao') ||
    norm.includes('desenvolvimento de sistemas')
  ) {
    matchedEvents.push('12_dezembro_final');
    if (norm.includes('desenvolvimento')) {
      matchedSubEvents.push('dezembro_formatura_dev');
    } else {
      matchedSubEvents.push('dezembro_confraternizacao');
    }
  }

  return { matchedEvents, matchedSubEvents };
}

function scanCharacters() {
  const characters = {};
  for (const id of CANONICAL_CHARACTERS) {
    characters[id] = null;
  }

  // Scan ONLY public/fotos/01_personagens/ so loose root photos like Moises.png.jpeg (Papai Noel) are excluded
  const charDir = path.join(FOTOS_DIR, '01_personagens');
  const charFiles = listFilesRecursive(charDir, IMAGE_EXTS);
  for (const absPath of charFiles) {
    const id = matchCharacterId(path.basename(absPath));
    if (id) {
      characters[id] = toPosixRelative(absPath);
    }
  }

  // Helpful aliases
  if (characters.edson && !characters.seu_edson) {
    characters.seu_edson = characters.edson;
  }
  if (characters.miguel && !characters.seu_miguel) {
    characters.seu_miguel = characters.miguel;
  }
  if (characters.jefferson && !characters.jeferson) {
    characters.jeferson = characters.jefferson;
  }
  if (characters.shirley && !characters.shirlei) {
    characters.shirlei = characters.shirley;
  }

  return characters;
}

function scanEvents() {
  const events = {};
  for (const key of EVENT_KEYS) {
    events[key] = [];
  }
  const subEvents = {};
  for (const key of SUB_EVENT_KEYS) {
    subEvents[key] = [];
  }
  const allPhotosSet = new Set();

  if (fs.existsSync(FOTOS_DIR)) {
    const entries = fs.readdirSync(FOTOS_DIR, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      if (normalizeText(entry.name) === '01_personagens') continue;

      const folderAbs = path.join(FOTOS_DIR, entry.name);
      const files = listFilesRecursive(folderAbs, IMAGE_EXTS).map(toPosixRelative);
      if (files.length === 0) continue;

      const { matchedEvents, matchedSubEvents } = classifyFolderToEvents(entry.name);
      for (const f of files) {
        allPhotosSet.add(f);
      }
      for (const evKey of matchedEvents) {
        events[evKey].push(...files);
      }
      for (const subKey of matchedSubEvents) {
        subEvents[subKey].push(...files);
      }
    }
  }

  for (const key of EVENT_KEYS) {
    events[key] = uniqueSorted(events[key]);
  }
  for (const key of SUB_EVENT_KEYS) {
    subEvents[key] = uniqueSorted(subEvents[key]);
  }

  return {
    events,
    subEvents,
    allPhotos: uniqueSorted(Array.from(allPhotosSet)),
  };
}

function scanAudio() {
  const audio = {
    trilha: {},
    sfx: {},
    falas: {},
  };

  for (const category of Object.keys(AUDIO_SLOTS)) {
    const catDir = path.join(AUDIO_DIR, category);
    const files = listFilesRecursive(catDir, AUDIO_EXTS);
    const byStem = new Map();
    for (const absPath of files) {
      const stem = normalizeText(path.basename(absPath, path.extname(absPath)));
      byStem.set(stem, toPosixRelative(absPath));
    }

    for (const slot of AUDIO_SLOTS[category]) {
      audio[category][slot] = byStem.get(normalizeText(slot)) ?? null;
    }

    for (const [stem, relPath] of byStem.entries()) {
      if (!(stem in audio[category])) {
        audio[category][stem] = relPath;
      }
    }
  }

  return audio;
}

function main() {
  const characters = scanCharacters();
  const { events, subEvents, allPhotos } = scanEvents();
  const audio = scanAudio();

  const manifest = {
    generatedAt: new Date().toISOString(),
    characters,
    events,
    subEvents,
    allPhotos,
    audio,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  const foundChars = Object.entries(characters).filter(([, v]) => Boolean(v)).length;
  const totalEventPhotos = allPhotos.length;
  const foundAudio = Object.values(audio).reduce(
    (acc, group) => acc + Object.values(group).filter(Boolean).length,
    0,
  );

  console.log(
    `[sync-assets] Manifest updated: ${foundChars} character photos, ${totalEventPhotos} event photos, ${foundAudio} audio files.`,
  );
}

main();
