import manifestRaw from './assetsManifest.json';

export type EventKey =
  | '02_fevereiro_carnaval'
  | '03_marco_jornada'
  | '04_abril_aniversario'
  | '05_maio_eventos'
  | '06_junho_festas'
  | '07_julho_estrada'
  | '08_agosto_eventos'
  | '09_setembro_exposaj'
  | '10_outubro_eventos'
  | '11_novembro_senac80'
  | '12_dezembro_final';

export type SubEventKey =
  // Canonical keys (organized by month/event, chronological order)
  | 'carnaval'
  | 'marco_jornada'
  | 'marco_visita_jaquison'
  | 'marco_carreta_taperoa'
  | 'abril_aniversario'
  | 'abril_eja_senac'
  | 'maio_maes'
  | 'maio_mocao_aplauso'
  | 'maio_maratona'
  | 'maio_formatura_rh'
  | 'maio_aniversario_cidade'
  | 'maio_premio_melhores'
  | 'maio_semana_s'
  | 'maio_conexo'
  | 'maio_corrida_sesc'
  | 'maio_carreta_castro_alves'
  | 'junho_sao_joao_copa'
  | 'agosto_lilas'
  | 'agosto_despedida_geovana'
  | 'agosto_despedida_irani'
  | 'setembro_exposaj'
  | 'setembro_merendeiras'
  | 'outubro_cuidado'
  | 'outubro_zenaide'
  | 'outubro_mostra_senac'
  | 'outubro_equipe80'
  | 'novembro_senac80'
  | 'novembro_valenca'
  | 'dezembro_formatura'
  | 'dezembro_confraternizacao'
  | 'dezembro_fernanda_cidada'
  // Legacy aliases kept for the previous versions (Video-01..05)
  | 'marco'
  | 'mocao_aplauso'
  | 'junho_formatura_rh'
  | 'julho_carreta_taperoa'
  | 'outubro_despedidas'
  | 'novembro_fernanda'
  | 'dezembro_formatura_dev';

export type AudioCategory = 'trilha' | 'sfx' | 'falas';

export interface AssetsManifest {
  generatedAt: string;
  characters: Record<string, string | null>;
  events: Record<EventKey, string[]>;
  subEvents: Record<SubEventKey, string[]>;
  allPhotos: string[];
  audio: {
    trilha: Record<string, string | null>;
    sfx: Record<string, string | null>;
    falas: Record<string, string | null>;
  };
}

export interface CharacterMeta {
  id: string;
  displayName: string;
  shortName: string;
  role: string;
  primaryColor: string;
  secondaryColor: string;
  skinTone: string;
  hairColor: string;
  hairStyle: 'short' | 'wavy' | 'bun' | 'bald-side' | 'curly' | 'bob' | 'spiky';
  hasGlasses?: boolean;
  mustache?: boolean;
}

export const CHARACTER_META: Record<string, CharacterMeta> = {
  bruno: {
    id: 'bruno',
    displayName: 'Bruno',
    shortName: 'Bruno',
    role: 'Motorista • Carreta Castro Alves',
    primaryColor: '#1D4ED8',
    secondaryColor: '#FACC15',
    skinTone: '#E8B896',
    hairColor: '#1F2937',
    hairStyle: 'short',
    hasGlasses: true,
  },
  shirley: {
    id: 'shirley',
    displayName: 'Shirlei',
    shortName: 'Shirlei',
    role: 'Motorista • Carreta Taperoá',
    primaryColor: '#DB2777',
    secondaryColor: '#FDE047',
    skinTone: '#D99B78',
    hairColor: '#451A03',
    hairStyle: 'wavy',
  },
  fernanda: {
    id: 'fernanda',
    displayName: 'Agente Fernanda (PF)',
    shortName: 'Fernanda',
    role: 'Agente Federal • Gerente',
    primaryColor: '#0F172A',
    secondaryColor: '#FACC15',
    skinTone: '#F1C2A0',
    hairColor: '#78350F',
    hairStyle: 'bun',
    hasGlasses: true,
  },
  edson: {
    id: 'edson',
    displayName: 'Seu Edson',
    shortName: 'Edson',
    role: 'Efetivado 2026!',
    primaryColor: '#16A34A',
    secondaryColor: '#FACC15',
    skinTone: '#C68B65',
    hairColor: '#9CA3AF',
    hairStyle: 'bald-side',
    mustache: true,
  },
  miguel: {
    id: 'miguel',
    displayName: 'Seu Miguel',
    shortName: 'Miguel',
    role: 'Mestre da Despedida',
    primaryColor: '#7C3AED',
    secondaryColor: '#FDE68A',
    skinTone: '#D49A74',
    hairColor: '#D1D5DB',
    hairStyle: 'bald-side',
    hasGlasses: true,
    mustache: true,
  },
  goretti: {
    id: 'goretti',
    displayName: 'Goretti',
    shortName: 'Goretti',
    role: 'Coração da Equipe',
    primaryColor: '#E11D48',
    secondaryColor: '#FBCFE8',
    skinTone: '#E5B290',
    hairColor: '#7C2D12',
    hairStyle: 'bob',
    hasGlasses: true,
  },
  irani: {
    id: 'irani',
    displayName: 'Irani',
    shortName: 'Irani',
    role: 'Equipe Senac 2026',
    primaryColor: '#059669',
    secondaryColor: '#FEF08A',
    skinTone: '#D89E79',
    hairColor: '#3B1E0E',
    hairStyle: 'bob',
  },
  geovana: {
    id: 'geovana',
    displayName: 'Geovana',
    shortName: 'Geovana',
    role: 'Despedida • Julho 2026',
    primaryColor: '#7C3AED',
    secondaryColor: '#FDE68A',
    skinTone: '#E3B08C',
    hairColor: '#3B1E0E',
    hairStyle: 'wavy',
  },
  renan: {
    id: 'renan',
    displayName: 'Renan',
    shortName: 'Renan',
    role: 'Pit-Stop Turbo',
    primaryColor: '#0284C7',
    secondaryColor: '#BAE6FD',
    skinTone: '#E0AC88',
    hairColor: '#111827',
    hairStyle: 'spiky',
  },
  moises: {
    id: 'moises',
    displayName: 'Moisés',
    shortName: 'Moisés',
    role: 'Pit-Stop Espuma',
    primaryColor: '#0D9488',
    secondaryColor: '#99F6E4',
    skinTone: '#B87A56',
    hairColor: '#1F2937',
    hairStyle: 'short',
  },
  carla: {
    id: 'carla',
    displayName: 'Carla',
    shortName: 'Carla',
    role: 'Equipe Senac 2026',
    primaryColor: '#A855F7',
    secondaryColor: '#F3E8FF',
    skinTone: '#E0AC88',
    hairColor: '#451A03',
    hairStyle: 'wavy',
  },
  jaquinson: {
    id: 'jaquinson',
    displayName: 'Jaquinson',
    shortName: 'Jaquinson',
    role: 'Embarque Junho',
    primaryColor: '#EA580C',
    secondaryColor: '#FED7AA',
    skinTone: '#C98A63',
    hairColor: '#111827',
    hairStyle: 'short',
  },
  junho: {
    id: 'junho',
    displayName: 'Junho',
    shortName: 'Junho',
    role: 'Lavagem da Carreta • Pit-Stop',
    primaryColor: '#0369A1',
    secondaryColor: '#BAE6FD',
    skinTone: '#D69A6A',
    hairColor: '#111827',
    hairStyle: 'bald-side',
    mustache: true,
  },
  thaise: {
    id: 'thaise',
    displayName: 'Thaise',
    shortName: 'Thaise',
    role: 'Nova Passageira',
    primaryColor: '#9333EA',
    secondaryColor: '#F3E8FF',
    skinTone: '#EBC09E',
    hairColor: '#3B1F0E',
    hairStyle: 'wavy',
  },
  laize: {
    id: 'laize',
    displayName: 'Laíze',
    shortName: 'Laíze',
    role: 'Nova Passageira',
    primaryColor: '#059669',
    secondaryColor: '#D1FAE5',
    skinTone: '#D69C76',
    hairColor: '#1F2937',
    hairStyle: 'curly',
  },
  max: {
    id: 'max',
    displayName: 'Max',
    shortName: 'Max',
    role: 'Novo Passageiro',
    primaryColor: '#2563EB',
    secondaryColor: '#DBEAFE',
    skinTone: '#C98B63',
    hairColor: '#111827',
    hairStyle: 'spiky',
  },
  alessandra: {
    id: 'alessandra',
    displayName: 'Alessandra',
    shortName: 'Alessandra',
    role: 'Nova Passageira',
    primaryColor: '#E11D48',
    secondaryColor: '#FFE4E6',
    skinTone: '#E6B794',
    hairColor: '#5C2C16',
    hairStyle: 'bob',
  },
  karina: {
    id: 'karina',
    displayName: 'Karina',
    shortName: 'Karina',
    role: 'Nova Passageira',
    primaryColor: '#D97706',
    secondaryColor: '#FEF3C7',
    skinTone: '#DFAA84',
    hairColor: '#27150C',
    hairStyle: 'wavy',
  },
  zenaide: {
    id: 'zenaide',
    displayName: 'Zenaide',
    shortName: 'Zenaide',
    role: 'Chá de Fralda Outubro',
    primaryColor: '#EC4899',
    secondaryColor: '#FCE7F3',
    skinTone: '#D99E79',
    hairColor: '#3B1E0E',
    hairStyle: 'bun',
  },
  jefferson: {
    id: 'jefferson',
    displayName: 'Jeferson',
    shortName: 'Jeferson',
    role: 'Mestre das Manobras',
    primaryColor: '#0EA5E9',
    secondaryColor: '#E0F2FE',
    skinTone: '#C58760',
    hairColor: '#1F2937',
    hairStyle: 'short',
  },
};

export const manifest = manifestRaw as AssetsManifest;

export function normalizeCharacterId(id: string): string {
  const norm = id
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/^seu_/, '')
    .replace(/[^a-z0-9_]+/g, '_');
  if (norm === 'jeferson') return 'jefferson';
  if (norm === 'shirlei') return 'shirley';
  return norm;
}

export function getCharacterMeta(id: string): CharacterMeta {
  const norm = normalizeCharacterId(id);
  if (CHARACTER_META[norm]) {
    return CHARACTER_META[norm];
  }
  const label = id.replace(/[_-]+/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());
  return {
    id: norm,
    displayName: label,
    shortName: label.split(' ')[0] || label,
    role: 'Equipe Senac 2026',
    primaryColor: '#2563EB',
    secondaryColor: '#FACC15',
    skinTone: '#DFAA84',
    hairColor: '#1F2937',
    hairStyle: 'short',
  };
}

export function getCharacterPhoto(id: string): string | null {
  const norm = normalizeCharacterId(id);
  return manifest.characters[norm] ?? manifest.characters[id] ?? null;
}

export function getEventPhotos(key: EventKey): string[] {
  return manifest.events[key] ?? [];
}

export function getSubEventPhotos(key: SubEventKey): string[] {
  return manifest.subEvents[key] ?? [];
}

export function getAllPhotos(): string[] {
  return manifest.allPhotos ?? [];
}

export function getAudioPath(category: AudioCategory, name: string): string | null {
  const group = manifest.audio[category];
  if (!group) return null;
  return group[name] ?? null;
}
