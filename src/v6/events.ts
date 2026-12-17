import { getSubEventPhotos, SubEventKey } from '../data/assets';

export interface V6EventDef {
  key: SubEventKey;
  title: string;
  caption: string;
}

export interface V6ResolvedEvent extends V6EventDef {
  photos: string[];
}

export interface V6PhotoReel {
  events: V6ResolvedEvent[];
  photos: string[];
  captions: string[];
  eyebrows: string[];
}

// Chronological order of the events exactly as organized inside each monthly folder.
export const V6_MONTH_EVENTS: Record<string, V6EventDef[]> = {
  fevereiro: [
    { key: 'carnaval', title: 'Carnaval', caption: 'Folia e alegria antes de pegar a estrada!' },
  ],
  marco: [
    { key: 'marco_jornada', title: 'Jornada Pedagógica', caption: 'Jornada Pedagógica SAJ ↔ SSA e Carreta Zero KM!' },
    { key: 'marco_visita_jaquison', title: 'Visita de Jaquison Beu', caption: 'Visita especial que marcou o mês!' },
    { key: 'marco_carreta_taperoa', title: 'Carreta Taperoá', caption: 'Carreta-Escola Taperoá levando oportunidades!' },
  ],
  abril: [
    { key: 'abril_aniversario', title: 'Aniversário da Unidade', caption: 'Celebrando mais um ano da nossa unidade!' },
    { key: 'abril_eja_senac', title: 'EJA SENAC', caption: 'Educação de Jovens e Adultos transformando vidas!' },
  ],
  maio: [
    { key: 'maio_maes', title: 'Dia das Mães', caption: 'Carinho e homenagem a todas as mães!' },
    { key: 'maio_mocao_aplauso', title: 'Moção de Aplauso', caption: 'Reconhecimento ao trabalho da nossa equipe!' },
    { key: 'maio_maratona', title: 'Maratona de Inovação', caption: 'Ideias que transformam!' },
    { key: 'maio_formatura_rh', title: 'Formatura de RH', caption: 'Mais uma turma preparada para o futuro!' },
    { key: 'maio_aniversario_cidade', title: 'Aniversário da Cidade', caption: 'Presentes e alegria para a nossa comunidade!' },
    { key: 'maio_premio_melhores', title: 'Prêmio Melhores do Ano', caption: 'Troféu mais que merecido!' },
    { key: 'maio_semana_s', title: 'Semana S', caption: 'Senac e Sesc em movimento!' },
    { key: 'maio_conexo', title: 'Ação CONEXO', caption: 'Sala do Empreendedor conectando oportunidades!' },
    { key: 'maio_corrida_sesc', title: 'Corrida SESC', caption: 'Energia total na pista!' },
    { key: 'maio_carreta_castro_alves', title: 'Carreta Castro Alves', caption: 'A carreta-escola de Castro Alves em ação!' },
  ],
  junho: [
    { key: 'junho_sao_joao_copa', title: 'São João, Copa e RH', caption: 'Arraiá, Copa e conquistas no mês de Junho!' },
  ],
  agosto: [
    { key: 'agosto_lilas', title: 'Agosto Lilás', caption: 'Roda de conversa: acolhimento, diálogo e respeito!' },
    // A despedida de Geovana acontece em Julho (cena própria V6Cena07JulhoGeovana)
    { key: 'agosto_despedida_irani', title: 'Despedida de Irani', caption: 'Sempre no coração da nossa equipe!' },
  ],
  setembro: [
    { key: 'setembro_exposaj', title: 'ExpoSaj e Cozinha Show', caption: 'Talentos e sabores que encantam!' },
    { key: 'setembro_merendeiras', title: 'Certificação das Merendeiras', caption: 'Certificado entregue com muito orgulho!' },
  ],
  outubro: [
    { key: 'outubro_cuidado', title: 'Semana do Cuidado', caption: 'Cuidar de quem cuida!' },
    { key: 'outubro_zenaide', title: 'Chá de Fralda da Zenaide', caption: 'Entrega especial da cegonha!' },
    { key: 'outubro_mostra_senac', title: 'Mostra SENAC', caption: 'Conhecimento e projetos que inspiram!' },
    { key: 'outubro_equipe80', title: 'Equipe 80 Anos SENAC', caption: 'Orgulho de fazer parte dessa história!' },
  ],
  novembro: [
    { key: 'novembro_senac80', title: 'Senac 80 Anos', caption: '80 anos transformando vidas!' },
    { key: 'novembro_valenca', title: 'Convênio Valença', caption: 'Entrega de certificados com muito orgulho!' },
  ],
  dezembro: [
    { key: 'dezembro_formatura', title: 'Formatura 2026', caption: 'Turmas de Administração e Desenvolvimento de Sistemas!' },
    { key: 'dezembro_confraternizacao', title: 'Confraternização SENAC SAJ', caption: 'Celebrando juntos cada conquista do ano!' },
    { key: 'dezembro_fernanda_cidada', title: 'Título de Cidadã Amargosense', caption: 'Homenagem justa à nossa Agente Fernanda!' },
  ],
};

export function buildV6Reel(monthEyebrow: string, defs: V6EventDef[]): V6PhotoReel {
  const events: V6ResolvedEvent[] = defs
    .map((def) => ({ ...def, photos: getSubEventPhotos(def.key) }))
    .filter((event) => event.photos.length > 0);

  const photos: string[] = [];
  const captions: string[] = [];
  const eyebrows: string[] = [];

  for (const event of events) {
    for (const photo of event.photos) {
      photos.push(photo);
      eyebrows.push(`${monthEyebrow} • ${event.title.toUpperCase()}`);
      captions.push(event.caption);
    }
  }

  return { events, photos, captions, eyebrows };
}
