# Na Estrada de 2026: A Viagem do Ano

Vídeo animado de fim de ano construído em **Remotion** (React + TypeScript + Tailwind CSS + SVG Animation), combinando estética cômica *Looney Tunes* e *Sitcom de escritório*.

## Versões disponíveis

- **`Video-02` (Principal — 4m 40s / 8.400 frames @ 30fps):**
  - Abertura com **Jeferson** manobrando as carretas **Castro Alves (Bruno)** e **Taperoá (Shirlei)**;
  - Fotos reais em destaque central (`HeroPhotoStage`) **sem repetições**;
  - **Agente Fernanda (Polícia Federal)** com balões gigantes de alta leitura;
  - Junho com limpeza pesada da carreta do Bruno (Renan e Moisés) seguida da visita de Jaquinson do RH;
  - Outubro com despedida de **Goretti, Irani, Carla e Renan**;
  - Trilha sonora contínua e divertida (`public/audio/trilha/alegre.mp3`) + 11 efeitos sonoros (`public/audio/sfx/`).
- **`Video-01` (Versão original — 2m 45s / 4.950 frames @ 30fps):** preservada intacta.

## Como rodar

```bash
npm install
npm run dev       # Sincroniza mídias e abre o Remotion Studio no navegador
npm run render    # Renderiza o Video-02 em Full HD (out/NaEstradaDe2026-V2.mp4)
npm run render:v1 # Renderiza o Video-01 em Full HD (out/NaEstradaDe2026-V1.mp4)
```

## Adicionando fotos reais dos personagens

Coloque os arquivos em `public/fotos/01_personagens/` com os nomes (`bruno.jpg`, `shirley.jpg`/`shirlei.jpg`, `fernanda.jpg`, `edson.jpg`, `miguel.jpg`, `goretti.jpg`, `irani.jpg`, `carla.jpg`, `renan.jpg`, `moises.jpg`, `jaquinson.jpg`, `thaise.jpg`, `laize.jpg`, `max.jpg`, `alessandra.jpg`, `karina.jpg`, `zenaide.jpg`, `jeferson.jpg`) e execute:

```bash
npm run sync-assets
```
