/**
 * Estilo portável: o que um override de componente pode escrever.
 *
 * É a interseção útil entre o `ViewStyle`/`TextStyle` do React Native e o
 * CSS — chaves com o mesmo nome e o mesmo significado nos dois lados. Números
 * são px (menos os adimensionais), e uma cor pode ser um slot do tema
 * (`'$primarySoft'`), que na web vira `var(--haquick-primarySoft)` e no native
 * é resolvido no scheme em vigor. É isso que faz um override seguir o
 * claro/escuro sem ser declarado duas vezes.
 */

/** Hex, rgb() etc., ou um slot do tema prefixado com `$`. */
export type ThemeColor = string;

type Dim = number | `${number}%`;

export type ComponentStyle = {
  backgroundColor?: ThemeColor;
  color?: ThemeColor;
  borderColor?: ThemeColor;
  borderWidth?: number;
  borderRadius?: number;

  padding?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  paddingTop?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  paddingRight?: number;
  margin?: number;
  marginHorizontal?: number;
  marginVertical?: number;
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginRight?: number;
  gap?: number;

  width?: Dim;
  height?: Dim;
  minWidth?: Dim;
  minHeight?: Dim;
  maxWidth?: Dim;
  maxHeight?: Dim;

  opacity?: number;
  flexGrow?: number;
  flexShrink?: number;
  flexDirection?: 'row' | 'column';
  alignSelf?: 'auto' | 'flex-start' | 'center' | 'flex-end' | 'stretch';
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';

  fontSize?: number;
  lineHeight?: number;
  fontWeight?: '400' | '500' | '600' | '700' | '800';
  fontFamily?: string;
  letterSpacing?: number;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textAlign?: 'left' | 'center' | 'right';
};

export const COLOR_KEYS = new Set<keyof ComponentStyle>(['backgroundColor', 'color', 'borderColor']);

const UNITLESS = new Set<keyof ComponentStyle>(['opacity', 'flexGrow', 'flexShrink', 'fontWeight']);

/** Chaves do React Native que a web escreve com outro nome. */
const CSS_NAME: Partial<Record<keyof ComponentStyle, string>> = {
  paddingHorizontal: 'padding-inline',
  paddingVertical: 'padding-block',
  marginHorizontal: 'margin-inline',
  marginVertical: 'margin-block',
};

export function isThemeSlot(value: unknown): value is `$${string}` {
  return typeof value === 'string' && value.startsWith('$');
}

/** `'$primarySoft'` → `var(--haquick-primarySoft)`; outra string passa intacta. */
export function colorToCSS(value: string): string {
  return isThemeSlot(value) ? `var(--haquick-${value.slice(1)})` : value;
}

/** Declarações CSS de um estilo portável, uma por linha. */
export function toCSSDeclarations(style: ComponentStyle): string[] {
  return (Object.keys(style) as (keyof ComponentStyle)[]).flatMap((key) => {
    const value = style[key];
    if (value === undefined || value === null) return [];
    const name = CSS_NAME[key] ?? key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    if (COLOR_KEYS.has(key)) return [`${name}: ${colorToCSS(String(value))};`];
    if (typeof value === 'number') return [`${name}: ${UNITLESS.has(key) ? value : `${value}px`};`];
    return [`${name}: ${value};`];
  });
}

/** O mesmo estilo com os slots resolvidos para cor concreta — o caminho do native. */
export function resolveColors(
  style: ComponentStyle,
  lookup: (slot: string) => string | undefined
): ComponentStyle {
  const out: Record<string, unknown> = { ...style };
  for (const key of COLOR_KEYS) {
    const value = style[key];
    if (isThemeSlot(value)) out[key] = lookup(value.slice(1)) ?? value;
  }
  return out as ComponentStyle;
}
