import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

/**
 * Escape hatch de estilo do native, aceito na raiz de todo componente.
 *
 * É o par do `className`/`style` da web: entra por último no array de estilo
 * da raiz, então vence o que o componente calcula. Componentes cuja raiz é um
 * `Text` (Typography, Label, HelperText) aceitam `TextStyle`.
 */
export type NativeStyleProps<S = ViewStyle> = {
  style?: StyleProp<S>;
};

export type NativeTextStyleProps = NativeStyleProps<TextStyle>;
