import { useMemo } from 'react';
import type { TextStyle, ViewStyle } from 'react-native';
import { resolveColors } from '../core/componentStyle';
import type { CssApiComponent } from '../core/cssApi';
import { themeColor, useTheme, useThemeConfig } from './theme';
// O `'$slot'` vem do tema escrito pelo app: só em runtime se sabe se existe.
import type { ThemeColorKey } from '../tokens/themes';

/**
 * Estilo de uma parte, já com os slots de cor resolvidos. `ViewStyle &
 * TextStyle` porque a mesma parte pode ser View ou Text conforme o
 * componente; quem aplica sabe qual é.
 */
export type PartStyle = ViewStyle & TextStyle;

export type PartStyles = Record<string, PartStyle | undefined>;

const NONE: PartStyles = {};

/**
 * Os overrides de `createTheme({ components })` para um componente, por
 * parte. Entra no array de estilo depois do que o componente calcula e antes
 * do `style` do app — a mesma ordem da web, onde o CSS gerado vem depois do
 * da biblioteca e o inline vence os dois.
 */
export function useOverrides(name: CssApiComponent): PartStyles {
  const theme = useTheme();
  const parts = useThemeConfig().components[name];

  return useMemo(() => {
    if (!parts) return NONE;
    const out: PartStyles = {};
    for (const [part, style] of Object.entries(parts)) {
      if (style) out[part] = resolveColors(style, (slot) => themeColor(theme, slot as ThemeColorKey)) as PartStyle;
    }
    return out;
  }, [parts, theme]);
}
