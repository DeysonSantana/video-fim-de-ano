import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const FOTOS_DIR = path.join(PUBLIC_DIR, 'fotos');
const PERSONAGENS_DIR = path.join(PUBLIC_DIR, 'Personagens');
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
  'geovana',
  'irani',
  'renan',
  'moises',
  'carla',
  'jaquinson',
  'junho',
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

const MONTH_EVENT_KEYS = {
  2: '02_fevereiro_carnaval',
  3: '03_marco_jornada',
  4: '04_abril_aniversario',
  5: '05_maio_eventos',
  6: '06_junho_festas',
  7: '07_julho_estrada',
  8: '08_agosto_eventos',
  9: '09_setembro_exposaj',
  10: '10_outubro_eventos',
  11: '11_novembro_senac80',
  12: '12_dezembro_final',
};

// Each folder is now organized by month and each photo is named after its event.
// The order of the subEvents array is the chronological/event order shown in the video.
const MONTHLY_EVENT_DEFS = {
  2: {
    subEvents: [
      { key: 'carnaval', match: () => true },
    ],
  },
  3: {
    subEvents: [
      { key: 'marco_jornada', match: (n) => n.includes('jornada') },
      { key: 'marco_visita_jaquison', match: (n) => n.includes('jaquison') || n.includes('visita') },
      { key: 'marco_carreta_taperoa', match: (n) => n.includes('taperoa') || n.includes('carreta') },
    ],
  },
  4: {
    subEvents: [
      { key: 'abril_aniversario', match: (n) => n.includes('aniversario') || n.includes('cepsaj') },
      { key: 'abril_eja_senac', match: (n) => n.includes('eja') },
    ],
  },
  5: {
    subEvents: [
      { key: 'maio_maes', match: (n) => n.includes('dia das maes') || n.includes('maes') },
      { key: 'maio_mocao_aplauso', match: (n) => n.includes('mocao') },
      { key: 'maio_maratona', match: (n) => n.includes('maratona') },
      { key: 'maio_formatura_rh', match: (n) => n.includes('formatura') || n.includes(' rh') || n.endsWith('_rh') || n.includes('_rh_') },
      { key: 'maio_aniversario_cidade', match: (n) => n.includes('anivesario') || n.includes('aniversario') || n.includes('cidade') },
      { key: 'maio_premio_melhores', match: (n) => n.includes('premio') || n.includes('melhores') },
      { key: 'maio_semana_s', match: (n) => n.includes('semana s') },
      { key: 'maio_conexo', match: (n) => n.includes('conexo') },
      { key: 'maio_corrida_sesc', match: (n) => n.includes('corrida') },
      { key: 'maio_carreta_castro_alves', match: (n) => n.includes('carreta') || n.includes('castro alves') },
    ],
  },
  6: {
    subEvents: [
      { key: 'junho_sao_joao_copa', match: () => true },
    ],
  },
  7: {
    subEvents: [],
  },
  8: {
    subEvents: [
      { key: 'agosto_lilas', match: (n) => n.includes('lilas') },
      { key: 'agosto_despedida_geovana', match: (n) => n.includes('geovana') },
      { key: 'agosto_despedida_irani', match: (n) => n.includes('irani') },
    ],
  },
  9: {
    subEvents: [
      { key: 'setembro_exposaj', match: (n) => n.includes('exposaj') },
      { key: 'setembro_merendeiras', match: (n) => n.includes('merendeira') },
    ],
  },
  10: {
    subEvents: [
      { key: 'outubro_cuidado', match: (n) => n.includes('cuidado') },
      { key: 'outubro_zenaide', match: (n) => n.includes('zenaide') || n.includes('fralda') },
      { key: 'outubro_mostra_senac', match: (n) => n.includes('mostra') },
      { key: 'outubro_equipe80', match: (n) => n.includes('equipe') || n.includes('80 anos') },
    ],
  },
  11: {
    subEvents: [
      { key: 'novembro_senac80', match: (n) => n.includes('80 anos') || n.includes('senac') },
      { key: 'novembro_valenca', match: (n) => n.includes('valenca') || n.includes('certificado') },
    ],
  },
  12: {
    subEvents: [
      { key: 'dezembro_formatura', match: (n) => n.includes('formatura') },
      { key: 'dezembro_confraternizacao', match: (n) => n.includes('confraternizacao') || n.includes('whatsapp') },
      { key: 'dezembro_fernanda_cidada', match: (n) => n.includes('fernanda') || n.includes('cidada') || n.includes('amargosense') },
    ],
  },
};

// Canonical sub-event keys (new organization) + legacy aliases kept so the
// previous versions (Video-01..05) continue to resolve their photo lookups.
const CANONICAL_SUB_EVENT_KEYS = [
  'carnaval',
  'marco_jornada',
  'marco_visita_jaquison',
  'marco_carreta_taperoa',
  'abril_aniversario',
  'abril_eja_senac',
  'maio_maes',
  'maio_mocao_aplauso',
  'maio_maratona',
  'maio_formatura_rh',
  'maio_aniversario_cidade',
  'maio_premio_melhores',
  'maio_semana_s',
  'maio_conexo',
  'maio_corrida_sesc',
  'maio_carreta_castro_alves',
  'junho_sao_joao_copa',
  'agosto_lilas',
  'agosto_despedida_geovana',
  'agosto_despedida_irani',
  'setembro_exposaj',
  'setembro_merendeiras',
  'outubro_cuidado',
  'outubro_zenaide',
  'outubro_mostra_senac',
  'outubro_equipe80',
  'novembro_senac80',
  'novembro_valenca',
  'dezembro_formatura',
  'dezembro_confraternizacao',
  'dezembro_fernanda_cidada',
];

const LEGACY_ALIASES = {
  marco: ['marco_jornada', 'marco_visita_jaquison'],
  mocao_aplauso: ['maio_mocao_aplauso'],
  junho_formatura_rh: ['maio_formatura_rh'],
  julho_carreta_taperoa: ['marco_carreta_taperoa'],
  outubro_despedidas: ['agosto_despedida_geovana', 'agosto_despedida_irani'],
  novembro_fernanda: ['dezembro_fernanda_cidada'],
  dezembro_formatura_dev: ['dezembro_formatura'],
};

const SUB_EVENT_KEYS = Array.from(
  new Set([...CANONICAL_SUB_EVENT_KEYS, ...Object.keys(LEGACY_ALIASES)]),
);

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
  return results;
}

// Natural sort ("1 - ...", "2 - ...", "10 - ..." stays 1, 2, 10) while keeping
// the human-readable order of the filenames inside each folder/event.
function naturalCompare(a, b) {
  const tokenize = (value) =>
    normalizeText(value).match(/(\d+|\D+)/g) ?? [];

  const aa = tokenize(a);
  const bb = tokenize(b);
  const max = Math.max(aa.length, bb.length);

  for (let i = 0; i < max; i++) {
    const x = aa[i];
    const y = bb[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;

    const xNum = /^\d+$/.test(x);
    const yNum = /^\d+$/.test(y);
    if (xNum && yNum) {
      const diff = Number(x) - Number(y);
      if (diff !== 0) return diff;
      // Tie-break: "01" before "1"
      if (x !== y) return x < y ? -1 : 1;
    } else if (xNum !== yNum) {
      return xNum ? -1 : 1;
    } else if (x !== y) {
      return x < y ? -1 : 1;
    }
  }
  return 0;
}

function uniqueSorted(items) {
  return Array.from(new Set(items));
}

function parseMonth(folderName) {
  const norm = normalizeText(folderName);
  const prefix = norm.match(/^(\d{1,2})(?:\D|$)/);
  if (prefix) {
    const month = Number(prefix[1]);
    if (month >= 1 && month <= 12) return month;
  }
  const names = [
    'janeiro',
    'fevereiro',
    'marco',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro',
  ];
  const idx = names.findIndex((name) => norm.includes(name));
  return idx >= 0 ? idx + 1 : null;
}

function matchCharacterId(filename) {
  const stem = normalizeText(path.basename(filename, path.extname(filename)))
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

  const tokenAliases = {
    alexandra: 'alessandra',
    alessandra: 'alessandra',
    taise: 'thaise',
    thaise: 'thaise',
    jeferson: 'jefferson',
    jefferson: 'jefferson',
    shirlei: 'shirley',
    shirley: 'shirley',
    seu_edson: 'edson',
    edson: 'edson',
    seu_miguel: 'miguel',
    miguel: 'miguel',
  };

  const tokens = stem.split('_').filter(Boolean);
  for (const token of tokens) {
    if (tokenAliases[token]) return tokenAliases[token];
  }
  for (const id of CANONICAL_CHARACTERS) {
    if (stem === id || stem.startsWith(`${id}_`) || stem.startsWith(`${id}-`) || stem.includes(`_${id}_`)) {
      return id;
    }
  }
  return null;
}

function scanCharacters() {
  const characters = {};
  const candidates = {};
  for (const id of CANONICAL_CHARACTERS) {
    characters[id] = null;
    candidates[id] = null;
  }

  const charFiles = listFilesRecursive(PERSONAGENS_DIR, IMAGE_EXTS);
  for (const absPath of charFiles) {
    const id = matchCharacterId(path.basename(absPath));
    if (!id) continue;

    const stem = normalizeText(path.basename(absPath, path.extname(absPath)));
    const isCorpo = stem.includes('corpo');
    if (!candidates[id] || isCorpo) {
      candidates[id] = toPosixRelative(absPath);
    }
  }

  for (const id of CANONICAL_CHARACTERS) {
    characters[id] = candidates[id] ?? null;
  }

  // Helpful aliases kept for compatibility
  if (characters.edson && !characters.seu_edson) characters.seu_edson = characters.edson;
  if (characters.miguel && !characters.seu_miguel) characters.seu_miguel = characters.miguel;
  if (characters.jefferson && !characters.jeferson) characters.jeferson = characters.jefferson;
  if (characters.shirley && !characters.shirlei) characters.shirlei = characters.shirley;

  return characters;
}

function scanEvents() {
  const events = {};
  for (const key of EVENT_KEYS) events[key] = [];

  const canonicalBuckets = {};
  for (const key of CANONICAL_SUB_EVENT_KEYS) canonicalBuckets[key] = [];

  const allPhotos = [];
  const warnings = [];

  if (fs.existsSync(FOTOS_DIR)) {
    const entries = fs
      .readdirSync(FOTOS_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
      .sort((a, b) => {
        const ma = parseMonth(a.name) ?? 99;
        const mb = parseMonth(b.name) ?? 99;
        if (ma !== mb) return ma - mb;
        return naturalCompare(a.name, b.name);
      });

    for (const entry of entries) {
      const month = parseMonth(entry.name);
      const eventKey = month ? MONTH_EVENT_KEYS[month] : null;
      const config = month ? MONTHLY_EVENT_DEFS[month] : null;

      const folderAbs = path.join(FOTOS_DIR, entry.name);
      const files = listFilesRecursive(folderAbs, IMAGE_EXTS)
        .map((abs) => ({
          abs,
          rel: toPosixRelative(abs),
          base: path.basename(abs),
          norm: normalizeText(path.basename(abs, path.extname(abs))),
        }))
        .sort((a, b) => naturalCompare(a.base, b.base));

      if (!eventKey || !config) {
        warnings.push(`Pasta sem mês reconhecido: ${entry.name} (${files.length} fotos ignoradas)`);
        continue;
      }

      for (const file of files) {
        const def = config.subEvents.find((candidate) => candidate.match(file.norm));
        if (!def) {
          warnings.push(`Foto sem evento reconhecido em "${entry.name}": ${file.base}`);
          continue;
        }
        canonicalBuckets[def.key].push(file.rel);
      }

      const orderedForMonth = config.subEvents.flatMap((def) => {
        const bucket = canonicalBuckets[def.key];
        bucket.sort((a, b) => naturalCompare(path.basename(a), path.basename(b)));
        return bucket;
      });

      events[eventKey] = uniqueSorted(orderedForMonth);
      allPhotos.push(...orderedForMonth);
    }
  }

  const subEvents = {};
  for (const key of SUB_EVENT_KEYS) subEvents[key] = [];

  for (const key of CANONICAL_SUB_EVENT_KEYS) {
    subEvents[key] = [...canonicalBuckets[key]];
  }

  for (const [aliasKey, sources] of Object.entries(LEGACY_ALIASES)) {
    subEvents[aliasKey] = uniqueSorted(
      sources.flatMap((source) => canonicalBuckets[source] ?? []),
    );
  }

  return {
    events,
    subEvents,
    allPhotos: uniqueSorted(allPhotos),
    warnings,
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
  const { events, subEvents, allPhotos, warnings } = scanEvents();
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
  const foundAudio = Object.values(audio).reduce(
    (acc, group) => acc + Object.values(group).filter(Boolean).length,
    0,
  );

  if (warnings.length > 0) {
    for (const warning of warnings) console.warn(`[sync-assets] AVISO: ${warning}`);
  }

  console.log(
    `[sync-assets] Manifest updated: ${foundChars} character photos, ${allPhotos.length} event photos, ${foundAudio} audio files.`,
  );
  console.log(
    `[sync-assets] Eventos por mês: ${EVENT_KEYS.map((key) => `${key}=${events[key].length}`).join(', ')}`,
  );
}

main();
