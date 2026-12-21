import {
  baseColors,
  defaultPaletteOptions,
  resolveIntent,
  type ColorIntent,
  type IntentColorInput,
  type PaletteOptions,
} from './palette';

export type SurfaceColors = {
  background: string;
  backgroundHover: string;
  backgroundPress: string;
  color: string;
  colorHover: string;
  borderColor: string;
  /**
   * Cor base das sombras.
   *
   * No tema claro é escura, como se espera. No escuro é CLARA: preto sobre
   * fundo quase preto não produz contraste nenhum, e é o contraste que
   * comunica que a superfície está acima das outras.
   */
  shadowColor: string;
  /**
   * Véu atrás de Dialog e BottomSheet. Mais opaco no escuro: preto a 45%
   * sobre um fundo quase preto não separa o modal do conteúdo.
   */
  overlay: string;
};

export const defaultSurfaces: { light: SurfaceColors; dark: SurfaceColors } = {
  light: {
    background: '#FBFBFD',
    backgroundHover: '#F1F3F8',
    backgroundPress: '#E6E9F0',
    color: '#0F172A',
    colorHover: '#0F172A',
    borderColor: '#E2E6EE',
    shadowColor: '#0F172A',
    overlay: 'rgba(0, 0, 0, 0.45)',
  },
  dark: {
    background: '#0F1117',
    backgroundHover: '#171A22',
    backgroundPress: '#1F232D',
    color: '#E6E8EE',
    colorHover: '#FFFFFF',
    borderColor: '#262A35',
    shadowColor: '#C7D2FE',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
};

/** Sufixos que cada intenção ganha no tema: `primary`, `primaryHover`, `primarySoft`... */
export type IntentSlot =
  | ''
  | 'Light'
  | 'Dark'
  | 'ContrastText'
  | 'Hover'
  | 'Press'
  | 'Soft'
  | 'SoftHover'
  | 'SoftText';

/** Chave de cor de uma intenção, inclusive as de `CustomIntents`. */
export type IntentColorKey = `${ColorIntent}${IntentSlot}`;

/** O tema resolvido de um scheme: superfícies mais as cores de cada intenção. */
export type ThemeColors = SurfaceColors & { [K in IntentColorKey]: string };

/** Qualquer chave de cor do tema, para `themeColor`. */
export type ThemeColorKey = keyof ThemeColors;

export type IntentColors = Partial<Record<ColorIntent, IntentColorInput>>;

export function buildIntentThemes(
  colors: IntentColors,
  options: Required<PaletteOptions> = defaultPaletteOptions,
  mode: 'light' | 'dark' = 'light'
) {
  const theme: Record<string, string> = {};

  (Object.keys(colors) as ColorIntent[]).forEach((intent) => {
    const resolved = resolveIntent(colors[intent]!, options);
    theme[intent] = resolved.main;
    theme[`${intent}Light`] = resolved.light;
    theme[`${intent}Dark`] = resolved.dark;
    theme[`${intent}ContrastText`] = resolved.contrastText;
    theme[`${intent}Hover`] = resolved.hover;
    theme[`${intent}Press`] = resolved.press;

    theme[`${intent}Soft`] = resolved.shades[options.softShade[mode]];
    theme[`${intent}SoftHover`] = resolved.shades[options.softHoverShade[mode]];
    theme[`${intent}SoftText`] = mode === 'dark' ? resolved.light : resolved.dark;
  });

  return theme;
}

/**
 * Temas concretos dos dois schemes.
 *
 * `schemeColors` sobrescreve intenções em um scheme só — é o caminho para uma
 * marca que fica ilegível no escuro. A substituição é por intenção inteira, e
 * não slot a slot: quem passa `{ primary: '#F472B6' }` no escuro recebe hover,
 * press e contrastText derivados dessa cor, não os da `primary` de fora.
 */
export function createAppThemes(
  colors: IntentColors = baseColors,
  options: Required<PaletteOptions> = defaultPaletteOptions,
  surfaces: { light: SurfaceColors; dark: SurfaceColors } = defaultSurfaces,
  schemeColors: { light?: IntentColors; dark?: IntentColors } = {}
) {
  // As chaves de intenção são montadas em runtime; o tipo diz quais saem.
  return {
    light: {
      ...surfaces.light,
      ...buildIntentThemes({ ...colors, ...schemeColors.light }, options, 'light'),
    } as ThemeColors,
    dark: {
      ...surfaces.dark,
      ...buildIntentThemes({ ...colors, ...schemeColors.dark }, options, 'dark'),
    } as ThemeColors,
  };
}

const defaultThemes = createAppThemes();

export const lightTheme = defaultThemes.light;
export const darkTheme = defaultThemes.dark;
