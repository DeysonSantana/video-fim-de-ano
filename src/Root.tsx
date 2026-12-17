import React from 'react';
import { Composition, Folder } from 'remotion';
import './index.css';
import { SCENE_DURATIONS, TOTAL_DURATION_FRAMES, VideoRoot } from './VideoRoot';
import { Cena01Abertura } from './scenes/Cena01Abertura';
import { Cena02Fevereiro } from './scenes/Cena02Fevereiro';
import { Cena03MarcoAbril } from './scenes/Cena03MarcoAbril';
import { Cena04Maio } from './scenes/Cena04Maio';
import { Cena05Junho } from './scenes/Cena05Junho';
import { Cena06SeuMiguel } from './scenes/Cena06SeuMiguel';
import { Cena07JulhoAgosto } from './scenes/Cena07JulhoAgosto';
import { Cena08Setembro } from './scenes/Cena08Setembro';
import { Cena09Outubro } from './scenes/Cena09Outubro';
import { Cena10Novembro } from './scenes/Cena10Novembro';
import { Cena11Dezembro } from './scenes/Cena11Dezembro';
import { Cena12Encerramento } from './scenes/Cena12Encerramento';

import { SCENE_DURATIONS_V2, TOTAL_DURATION_FRAMES_V2, VideoRootV2 } from './v2/VideoRootV2';
import { Cena01AberturaV2 } from './v2/scenes/Cena01AberturaV2';
import { Cena02FevereiroV2 } from './v2/scenes/Cena02FevereiroV2';
import { Cena03MarcoAbrilV2 } from './v2/scenes/Cena03MarcoAbrilV2';
import { Cena04MaioV2 } from './v2/scenes/Cena04MaioV2';
import { Cena05JunhoV2 } from './v2/scenes/Cena05JunhoV2';
import { Cena06SeuMiguelV2 } from './v2/scenes/Cena06SeuMiguelV2';
import { Cena07JulhoAgostoV2 } from './v2/scenes/Cena07JulhoAgostoV2';
import { Cena08SetembroV2 } from './v2/scenes/Cena08SetembroV2';
import { Cena09OutubroV2 } from './v2/scenes/Cena09OutubroV2';
import { Cena10NovembroV2 } from './v2/scenes/Cena10NovembroV2';
import { Cena11DezembroV2 } from './v2/scenes/Cena11DezembroV2';
import { Cena12EncerramentoV2 } from './v2/scenes/Cena12EncerramentoV2';

import { SCENE_DURATIONS_V3, TOTAL_DURATION_FRAMES_V3, VideoRootV3 } from './v3/VideoRootV3';
import { TOTAL_DURATION_FRAMES_V4, VideoRootV4 } from './v4/VideoRootV4';
import { TOTAL_DURATION_FRAMES_V5, VideoRootV5 } from './v5/VideoRootV5';
import { TOTAL_DURATION_FRAMES_V6, VideoRootV6 } from './v6/VideoRootV6';
import { V3Cena01Abertura } from './v3/scenes/V3Cena01Abertura';
import { V3Cena02Fevereiro } from './v3/scenes/V3Cena02Fevereiro';
import { V3Cena03MarcoAbril } from './v3/scenes/V3Cena03MarcoAbril';
import { V3Cena04Maio } from './v3/scenes/V3Cena04Maio';
import { V3Cena05Junho } from './v3/scenes/V3Cena05Junho';
import { V3Cena06SeuMiguel } from './v3/scenes/V3Cena06SeuMiguel';
import { V3Cena07JulhoAgosto } from './v3/scenes/V3Cena07JulhoAgosto';
import { V3Cena08Setembro } from './v3/scenes/V3Cena08Setembro';
import { V3Cena09Outubro } from './v3/scenes/V3Cena09Outubro';
import { V3Cena10Novembro } from './v3/scenes/V3Cena10Novembro';
import { V3Cena11Dezembro } from './v3/scenes/V3Cena11Dezembro';
import { V3Cena12Encerramento } from './v3/scenes/V3Cena12Encerramento';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Versão 06 FINAL: todas as 95 fotos em ordem cronológica por mês/evento */}
      <Composition
        id="Video-06"
        component={VideoRootV6}
        durationInFrames={TOTAL_DURATION_FRAMES_V6}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Versão 05: 8 Trilhas Caricatas/Sitcom por Mês + Elenco 100% Completo */}
      <Composition
        id="Video-05"
        component={VideoRootV5}
        durationInFrames={TOTAL_DURATION_FRAMES_V5}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Versão 04 Salva */}
      <Composition
        id="Video-04"
        component={VideoRootV4}
        durationInFrames={TOTAL_DURATION_FRAMES_V4}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Versão 03 Salva */}
      <Composition
        id="Video-03"
        component={VideoRootV3}
        durationInFrames={TOTAL_DURATION_FRAMES_V3}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Versão 02 Salva */}
      <Composition
        id="Video-02"
        component={VideoRootV2}
        durationInFrames={TOTAL_DURATION_FRAMES_V2}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Versão 01 Original Salva */}
      <Composition
        id="Video-01"
        component={VideoRoot}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Folder name="Cenas-V3">
        <Composition id="V3-Cena01-Abertura" component={V3Cena01Abertura} durationInFrames={SCENE_DURATIONS_V3.cena01} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena02-Fevereiro" component={V3Cena02Fevereiro} durationInFrames={SCENE_DURATIONS_V3.cena02} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena03-MarcoAbril" component={V3Cena03MarcoAbril} durationInFrames={SCENE_DURATIONS_V3.cena03} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena04-Maio" component={V3Cena04Maio} durationInFrames={SCENE_DURATIONS_V3.cena04} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena05-Junho" component={V3Cena05Junho} durationInFrames={SCENE_DURATIONS_V3.cena05} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena06-SeuMiguel" component={V3Cena06SeuMiguel} durationInFrames={SCENE_DURATIONS_V3.cena06} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena07-JulhoAgosto" component={V3Cena07JulhoAgosto} durationInFrames={SCENE_DURATIONS_V3.cena07} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena08-Setembro" component={V3Cena08Setembro} durationInFrames={SCENE_DURATIONS_V3.cena08} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena09-Outubro" component={V3Cena09Outubro} durationInFrames={SCENE_DURATIONS_V3.cena09} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena10-Novembro" component={V3Cena10Novembro} durationInFrames={SCENE_DURATIONS_V3.cena10} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena11-Dezembro" component={V3Cena11Dezembro} durationInFrames={SCENE_DURATIONS_V3.cena11} fps={30} width={1920} height={1080} />
        <Composition id="V3-Cena12-Encerramento" component={V3Cena12Encerramento} durationInFrames={SCENE_DURATIONS_V3.cena12} fps={30} width={1920} height={1080} />
      </Folder>

      <Folder name="Cenas-V2">
        <Composition id="V2-Cena01-Abertura" component={Cena01AberturaV2} durationInFrames={SCENE_DURATIONS_V2.cena01} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena02-Fevereiro" component={Cena02FevereiroV2} durationInFrames={SCENE_DURATIONS_V2.cena02} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena03-MarcoAbril" component={Cena03MarcoAbrilV2} durationInFrames={SCENE_DURATIONS_V2.cena03} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena04-Maio" component={Cena04MaioV2} durationInFrames={SCENE_DURATIONS_V2.cena04} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena05-Junho" component={Cena05JunhoV2} durationInFrames={SCENE_DURATIONS_V2.cena05} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena06-SeuMiguel" component={Cena06SeuMiguelV2} durationInFrames={SCENE_DURATIONS_V2.cena06} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena07-JulhoAgosto" component={Cena07JulhoAgostoV2} durationInFrames={SCENE_DURATIONS_V2.cena07} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena08-Setembro" component={Cena08SetembroV2} durationInFrames={SCENE_DURATIONS_V2.cena08} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena09-Outubro" component={Cena09OutubroV2} durationInFrames={SCENE_DURATIONS_V2.cena09} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena10-Novembro" component={Cena10NovembroV2} durationInFrames={SCENE_DURATIONS_V2.cena10} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena11-Dezembro" component={Cena11DezembroV2} durationInFrames={SCENE_DURATIONS_V2.cena11} fps={30} width={1920} height={1080} />
        <Composition id="V2-Cena12-Encerramento" component={Cena12EncerramentoV2} durationInFrames={SCENE_DURATIONS_V2.cena12} fps={30} width={1920} height={1080} />
      </Folder>

      <Folder name="Cenas-V1">
        <Composition id="V1-Cena01-Abertura" component={Cena01Abertura} durationInFrames={SCENE_DURATIONS.cena01} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena02-Fevereiro" component={Cena02Fevereiro} durationInFrames={SCENE_DURATIONS.cena02} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena03-MarcoAbril" component={Cena03MarcoAbril} durationInFrames={SCENE_DURATIONS.cena03} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena04-Maio" component={Cena04Maio} durationInFrames={SCENE_DURATIONS.cena04} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena05-Junho" component={Cena05Junho} durationInFrames={SCENE_DURATIONS.cena05} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena06-SeuMiguel" component={Cena06SeuMiguel} durationInFrames={SCENE_DURATIONS.cena06} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena07-JulhoAgosto" component={Cena07JulhoAgosto} durationInFrames={SCENE_DURATIONS.cena07} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena08-Setembro" component={Cena08Setembro} durationInFrames={SCENE_DURATIONS.cena08} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena09-Outubro" component={Cena09Outubro} durationInFrames={SCENE_DURATIONS.cena09} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena10-Novembro" component={Cena10Novembro} durationInFrames={SCENE_DURATIONS.cena10} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena11-Dezembro" component={Cena11Dezembro} durationInFrames={SCENE_DURATIONS.cena11} fps={30} width={1920} height={1080} />
        <Composition id="V1-Cena12-Encerramento" component={Cena12Encerramento} durationInFrames={SCENE_DURATIONS.cena12} fps={30} width={1920} height={1080} />
      </Folder>
    </>
  );
};
