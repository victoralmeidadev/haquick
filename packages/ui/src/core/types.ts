import type { ColorIntent } from '../tokens/palette';

export type { ColorIntent };
export type SurfaceVariant = 'solid' | 'soft' | 'outline' | 'ghost';
export type Size = 'sm' | 'md' | 'lg';

export type ButtonProps = {
  children?: React.ReactNode;
  variant?: SurfaceVariant;
  intent?: ColorIntent;
  size?: Size;
  disabled?: boolean;
  /** Mostra o spinner no lugar de `startIcon` e desabilita o botão. */
  loading?: boolean;
  /** Ocupa toda a largura do container. */
  fullWidth?: boolean;
  /** Ícone antes do texto. */
  startIcon?: React.ReactNode;
  /** Ícone depois do texto. */
  endIcon?: React.ReactNode;
  onPress?: () => void;
};

export type CheckboxProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  indeterminate?: boolean;
  disabled?: boolean;
  intent?: ColorIntent;
  size?: Size;
  label?: React.ReactNode;
};

export type DialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  /** Ações do rodapé. */
  footer?: React.ReactNode;
};
