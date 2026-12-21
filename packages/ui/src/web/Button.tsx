import { applyTheme } from './theme';
import { cx, type WebStyleProps } from './props';
import type { ButtonProps } from '../core/types';
import './components.css';

export function Button({
  children,
  variant = 'solid',
  intent = 'primary',
  size = 'md',
  disabled,
  loading,
  fullWidth,
  startIcon,
  endIcon,
  onPress,
  className,
  style,
}: ButtonProps & WebStyleProps) {
  applyTheme();

  const start = loading ? <span className="haquick-spin" aria-hidden /> : startIcon;

  return (
    <button
      type="button"
      className={cx('haquick-btn', className)}
      data-variant={variant}
      data-intent={intent}
      data-size={size}
      data-full={fullWidth ? 'true' : undefined}
      disabled={disabled || loading}
      aria-busy={!!loading}
      onClick={onPress}
      style={style}
    >
      {start ? (
        <span className="haquick-btn-icon" data-side="start" aria-hidden>
          {start}
        </span>
      ) : null}
      {children != null ? <span className="haquick-btn-label">{children}</span> : null}
      {endIcon ? (
        <span className="haquick-btn-icon" data-side="end" aria-hidden>
          {endIcon}
        </span>
      ) : null}
    </button>
  );
}
