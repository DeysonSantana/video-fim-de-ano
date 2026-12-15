import { loadFont as loadBangers } from '@remotion/google-fonts/Bangers';
import { loadFont as loadFredoka } from '@remotion/google-fonts/Fredoka';
import { loadFont as loadMontserrat } from '@remotion/google-fonts/Montserrat';

const bangers = loadBangers('normal', {
  weights: ['400'],
  subsets: ['latin'],
});

const fredoka = loadFredoka('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const montserrat = loadMontserrat('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

export const FONT_BANGERS = bangers.fontFamily;
export const FONT_FREDOKA = fredoka.fontFamily;
export const FONT_MONTSERRAT = montserrat.fontFamily;
