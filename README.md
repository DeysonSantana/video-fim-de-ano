# Na Estrada de 2026: A Viagem do Ano

Vídeo animado de fim de ano construído em **Remotion** (React + TypeScript + Tailwind CSS + SVG Animation), combinando estética ilustrada *broadcast*, humor *Looney Tunes* e *Sitcom de escritório*.

## Versões disponíveis (todas preservadas no projeto)

- **`Video-06` (FINAL — 6m 00s / 10.800 frames @ 30fps):**
  - **Todas as 95 fotos** das 10 pastas mensais atuais em `public/fotos/`, exibidas em **ordem cronológica por mês e pela ordem dos eventos dentro de cada pasta** (Fevereiro → Dezembro, incluindo os novos eventos de Março, Maio, Setembro, Outubro, Novembro e Dezembro);
  - **Despedidas na estrada com parada da carreta em ponto específico da rua**: Carla & Renan descem após a visita de Jaquinson e antes da volta de Seu Miguel (Junho); Geovana desce em Julho (com sprite próprio e o registro fotográfico da despedida); Goretti desce em Outubro;
  - **Junho integra a equipe de lavagem da Carreta Castro Alves** ao lado de Renan e Moisés no pit-stop de Junho (sprites próprios gerados a partir de `public/Personagens/`);
  - Mantém o visual ilustrado da V3, o elenco completo da V5 e as **8 trilhas + 17 efeitos sonoros** alinhados à nova linha do tempo;
  - `scripts/sync-assets.mjs` foi corrigido para reconhecer as pastas mensais, classificar as fotos pelo nome do evento e escanear os personagens em `public/Personagens/`.
- **`Video-05` (4m 40s / 8.400 frames @ 30fps):**
  - Elenco **100% completo em ilustração oficial** (17 personagens + Carreta-Escola = 120 sprites PNG transparentes em `public/v3-sprites/`), incluindo **Moisés** e **Jaquinson**;
  - **8 trilhas musicais caricatas/sitcom bem distintas por mês**: Sitcom *slap-bass* (`v5-sitcom.mp3`), Carnaval com surdo e apito (`v5-carnaval.mp3`), Perseguição 166 BPM em Maio (`v5-chase.mp3`), Forró Pé-de-Serra em Junho (`v5-forro.mp3`), *Tiptoe* cômico em Seu Miguel (`v5-tiptoe.mp3`), Bossa Nova em Julho–Setembro (`v5-bossa.mp3`), Balada emotiva na despedida (`v5-emocao.mp3`) e Big-Band Swing com sinos de Natal (`v5-festa.mp3`);
  - **17 efeitos sonoros cômicos** (`apito_carnaval.mp3`, `boing.mp3`, `ba_dum_tss.mp3`, `sirene_pf.mp3`, `pop.mp3`, `record_scratch.mp3`, `manobra.mp3`, `buzina.mp3`, `freio.mp3`, `fanfarra.mp3`, `aplausos.mp3`, `whoosh.mp3`, `pitstop.mp3`, `plim.mp3`, `trombone.mp3`, `risadas.mp3`, `fogos.mp3`).
- **`Video-04` (4m 40s):** Visual ilustrado com trilha contínua `bahia-dinamica.mp3` e efeitos cômicos.
- **`Video-03` (4m 40s):** Primeira versão ilustrada estilo *broadcast* (cenário estrada tropical, Carreta-Escola oficial, fotos em tela cheia e Álbum de Viagem Polaroid).
- **`Video-02` (4m 40s):** Versão em SVG vetorial com fotos ampliadas (`HeroPhotoStage`), sem repetições, Agente Fernanda PF e trilha contínua.
- **`Video-01` (2m 45s):** Versão original em SVG vetorial (4.950 frames).

## Como rodar

```bash
npm install
npm run dev        # Sincroniza mídias e abre o Remotion Studio no navegador
npm run render     # Renderiza o Video-06 (FINAL) em Full HD (out/NaEstradaDe2026-V6.mp4)
npm run render:v6  # Renderiza o Video-06 (FINAL) em Full HD (out/NaEstradaDe2026-V6.mp4)
npm run render:v5  # Renderiza o Video-05 (out/NaEstradaDe2026-V5.mp4)
npm run render:v4  # Renderiza o Video-04 (out/NaEstradaDe2026-V4.mp4)
npm run render:v3  # Renderiza o Video-03 (out/NaEstradaDe2026-V3.mp4)
npm run render:v2  # Renderiza o Video-02 (out/NaEstradaDe2026-V2.mp4)
npm run render:v1  # Renderiza o Video-01 (out/NaEstradaDe2026-V1.mp4)
```

## Scripts auxiliares

- `npm run sync-assets`: Atualiza `src/data/assetsManifest.json` com fotos e áudios em `public/`.
- `npm run prepare-v3`: Recorta automaticamente os PNGs transparentes de `public/Personagens/` para `public/v3-sprites/`.
- `npm run generate-v5-audio`: Gera as 8 trilhas caricatas/sitcom e os novos efeitos sonoros da versão 5.
