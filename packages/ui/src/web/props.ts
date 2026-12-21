import type { CSSProperties } from 'react';

/**
 * Escape hatch de estilo da web, aceito na raiz de todo componente.
 *
 * Não faz parte das props compartilhadas: no native o equivalente é `style`
 * com `StyleProp` do React Native, e um tipo comum aos dois seria pequeno
 * demais para servir. Código de app que usa `className` é código web.
 */
export type WebStyleProps = {
  /** Classe adicionada à raiz, depois da classe da biblioteca. */
  className?: string;
  /** Estilo inline da raiz. Vence o que o componente calcula. */
  style?: CSSProperties;
};

export function cx(...names: (string | false | null | undefined)[]): string {
  return names.filter(Boolean).join(' ');
}
