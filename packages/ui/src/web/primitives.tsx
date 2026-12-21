import { createElement, type CSSProperties, type KeyboardEvent, type ReactElement } from 'react';
import { applyTheme } from './theme';
import { cx, type WebStyleProps } from './props';
import { TAG_BY_VARIANT, TYPOGRAPHY } from '../core/typography';
import { AVATAR_SIZES, ICON_BUTTON_SIZES, LABEL_FONT, LINK_FONT, SPACER_SIZES } from '../core/scales';
import { space } from '../tokens/spacing';
import type {
  AvatarProps,
  BadgeProps,
  CardProps,
  ChipProps,
  DividerProps,
  HelperTextProps,
  IconButtonProps,
  LabelProps,
  LinkProps,
  SkeletonProps,
  SpacerProps,
  TypographyProps,
} from '../core/components';
import './components.css';

export function Typography({
  variant = 'body1',
  intent,
  children,
  align,
  color,
  className,
  style,
}: TypographyProps & WebStyleProps): ReactElement {
  applyTheme();
  const t = TYPOGRAPHY[variant];

  const computed: CSSProperties = {
    fontSize: t.size,
    lineHeight: `${t.line}px`,
    fontWeight: t.weight,
    textTransform: t.transform,
    letterSpacing: t.spacing,
    textAlign: align,
    color,
  };

  return createElement(
    TAG_BY_VARIANT[variant],
    {
      className: cx('haquick-txt', className),
      'data-intent': intent,
      style: { ...computed, ...style },
    },
    children
  );
}

export function Card({
  children,
  raised = 0,
  gap,
  padding,
  width,
  maxWidth,
  fill,
  onPress,
  disabled,
  className,
  style,
}: CardProps & WebStyleProps) {
  applyTheme();
  const interactive = onPress && !disabled;
  return (
    <div
      className={cx('haquick-card', className)}
      data-raised={raised || undefined}
      data-pressable={onPress ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      role={onPress ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-disabled={onPress && disabled ? true : undefined}
      onClick={interactive ? onPress : undefined}
      onKeyDown={
        interactive
          ? (e: KeyboardEvent<HTMLDivElement>) => {
              if (e.target !== e.currentTarget) return;
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPress();
              }
            }
          : undefined
      }
      style={{
        gap: space(gap),
        padding: padding !== undefined ? space(padding) : undefined,
        width,
        maxWidth,
        flexGrow: fill ? 1 : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

type PartProps = { children?: React.ReactNode } & WebStyleProps;

export function CardHeader({ children, className, style }: PartProps) {
  return (
    <div className={cx('haquick-card-head', className)} style={style}>
      {children}
    </div>
  );
}

export function CardContent({ children, className, style }: PartProps) {
  return (
    <div className={cx('haquick-card-content', className)} style={style}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  divided,
  justify = 'start',
  className,
  style,
}: PartProps & {
  divided?: boolean;
  justify?: 'start' | 'center' | 'end' | 'between';
}) {
  const map = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' };
  return (
    <div
      className={cx('haquick-card-foot', className)}
      data-divided={divided || undefined}
      style={{ justifyContent: map[justify], ...style }}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  subtitle,
  className,
  style,
}: PartProps & { subtitle?: React.ReactNode }) {
  return (
    <div className={cx('haquick-card-title', className)} style={style}>
      <Typography variant="h6">{children}</Typography>
      {subtitle ? (
        <Typography variant="body2" intent="neutral">
          {subtitle}
        </Typography>
      ) : null}
    </div>
  );
}

export function CardMedia({
  src,
  alt,
  height = 160,
  className,
  style,
}: { src: string; alt?: string; height?: number } & WebStyleProps) {
  return (
    <div className={cx('haquick-card-media', className)} style={{ height, ...style }}>
      <img src={src} alt={alt ?? ''} />
    </div>
  );
}

export function Badge({ children, intent = 'primary', size = 'md', className, style }: BadgeProps & WebStyleProps) {
  applyTheme();
  return (
    <span className={cx('haquick-badge', className)} data-intent={intent} data-size={size} style={style}>
      {children}
    </span>
  );
}

export function Chip({
  children,
  intent = 'neutral',
  variant = 'outline',
  size = 'md',
  leading,
  onPress,
  onRemove,
  disabled,
  className,
  style,
}: ChipProps & WebStyleProps) {
  applyTheme();

  const onKeyDown = onPress
    ? (e: KeyboardEvent<HTMLSpanElement>) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPress();
        }
      }
    : undefined;

  return (
    <span
      className={cx('haquick-chip', className)}
      data-intent={intent}
      data-variant={variant}
      data-size={size}
      data-pressable={onPress ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      onClick={onPress}
      onKeyDown={onKeyDown}
      role={onPress ? 'button' : undefined}
      tabIndex={onPress && !disabled ? 0 : undefined}
      aria-disabled={onPress && disabled ? true : undefined}
      style={style}
    >
      {leading}
      {children}
      {onRemove ? (
        <button
          type="button"
          className="haquick-chip-x"
          aria-label="Remover"
          disabled={disabled}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          ✕
        </button>
      ) : null}
    </span>
  );
}

export function Avatar({
  src,
  initials,
  label,
  intent = 'primary',
  size = 'md',
  className,
  style,
}: AvatarProps & WebStyleProps) {
  applyTheme();
  const s = AVATAR_SIZES[size];
  return (
    <span
      className={cx('haquick-avatar', className)}
      data-intent={intent}
      data-size={size}
      style={{ width: s.box, height: s.box, fontSize: s.font, ...style }}
    >
      {src ? <img src={src} alt={label ?? ''} /> : initials}
    </span>
  );
}

export function Skeleton({ variant = 'text', width, height, className, style }: SkeletonProps & WebStyleProps) {
  applyTheme();
  return (
    <div
      className={cx('haquick-skel', className)}
      data-variant={variant}
      style={{ width, height, ...style }}
    />
  );
}

export function Divider({ orientation = 'horizontal', className, style }: DividerProps & WebStyleProps) {
  applyTheme();
  return <hr className={cx('haquick-divider', className)} data-orientation={orientation} style={style} />;
}

export function Spacer({ size = 'md', fill, className, style }: SpacerProps & WebStyleProps) {
  const v = SPACER_SIZES[size];
  return (
    <div
      className={cx('haquick-spacer', className)}
      data-fill={fill ? 'true' : undefined}
      style={{ width: v, height: v, ...style }}
    />
  );
}

export function IconButton({
  children,
  label,
  variant = 'ghost',
  intent = 'neutral',
  size = 'md',
  rounded,
  disabled,
  onPress,
  className,
  style,
}: IconButtonProps & WebStyleProps) {
  applyTheme();
  const s = ICON_BUTTON_SIZES[size];
  return (
    <button
      type="button"
      className={cx('haquick-ib', className)}
      data-variant={variant}
      data-intent={intent}
      data-rounded={rounded ? 'true' : undefined}
      style={{ width: s.box, height: s.box, fontSize: s.font, ...style }}
      aria-label={label}
      disabled={disabled}
      onClick={onPress}
    >
      {children}
    </button>
  );
}

export function Link({
  children,
  href,
  intent = 'primary',
  underline = 'hover',
  size = 'md',
  disabled,
  onPress,
  className,
  style,
}: LinkProps & WebStyleProps) {
  applyTheme();
  const f = LINK_FONT[size];
  const shared = {
    className: cx('haquick-link', className),
    'data-intent': intent,
    'data-underline': underline,
    'data-disabled': disabled ? 'true' : undefined,
    style: { fontSize: f.size, lineHeight: `${f.line}px`, ...style },
  } as const;

  return href ? (
    <a {...shared} href={href} aria-disabled={disabled || undefined}>
      {children}
    </a>
  ) : (
    <button {...shared} type="button" disabled={disabled} onClick={onPress}>
      {children}
    </button>
  );
}

export function Label({ children, required, size = 'md', htmlFor, className, style }: LabelProps & WebStyleProps) {
  applyTheme();
  const f = LABEL_FONT[size];
  return (
    <label
      className={cx('haquick-label', className)}
      htmlFor={htmlFor}
      style={{ fontSize: f.size, lineHeight: `${f.line}px`, ...style }}
    >
      {children}
      {required ? <span className="haquick-label-req"> *</span> : null}
    </label>
  );
}

export function HelperText({ children, error, className, style }: HelperTextProps & WebStyleProps) {
  applyTheme();
  return (
    <span className={cx('haquick-helper', className)} data-error={error ? 'true' : undefined} style={style}>
      {children}
    </span>
  );
}
