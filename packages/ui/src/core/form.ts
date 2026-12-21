import type { Size } from './types';

export type InputProps = {
  value?: string;
  defaultValue?: string;
  onChangeText?: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  secure?: boolean;
  inputMode?: 'text' | 'email' | 'numeric' | 'tel' | 'url' | 'search';
  autoFocus?: boolean;
  size?: Size;
  multiline?: boolean;
  rows?: number;
  label?: string;
  /** Id do campo, para associar a um `<Label htmlFor>`. No native vira `nativeID`. */
  id?: string;
  /** Limite de caracteres. */
  maxLength?: number;
  /** Rótulo da tecla Enter do teclado virtual. Na web vira `enterKeyHint`. */
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
  /** Enter pressionado. Na web dispara no Enter de um campo de uma linha. */
  onSubmitEditing?: () => void;
  /**
   * O que o Enter faz: enviar e manter o foco, enviar e tirar o foco, ou
   * quebrar linha (só `multiline`). Sem isto vale o padrão da plataforma.
   */
  submitBehavior?: 'submit' | 'blurAndSubmit' | 'newline';
};

/** O que a `ref` do `Input` expõe, igual nas duas plataformas. */
export type InputHandle = {
  focus: () => void;
  blur: () => void;
  clear: () => void;
};

export const INPUT_FONT: Record<Size, number> = { sm: 13, md: 15, lg: 17 };
export const INPUT_PAD: Record<Size, { x: number; y: number; min: number }> = {
  sm: { x: 8, y: 4, min: 32 },
  md: { x: 12, y: 8, min: 40 },
  lg: { x: 12, y: 12, min: 48 },
};

/** Mapeia o inputMode normalizado para o keyboardType do React Native. */
export const KEYBOARD_TYPE = {
  text: 'default',
  email: 'email-address',
  numeric: 'numeric',
  tel: 'phone-pad',
  url: 'url',
  search: 'default',
} as const;
