import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import * as RadixTooltip from '@radix-ui/react-tooltip';
import { applyTheme } from './theme';
import { cx, type WebStyleProps } from './props';
import { Typography, IconButton } from './primitives';
import { DURATIONS, TIMELINE_DOT } from '../core/scales';
import type {
  AccordionItemProps,
  AlertProps,
  CollapseProps,
  EmptyStateProps,
  FadeProps,
  ListItemProps,
  PageHeaderProps,
  StatCardProps,
  TimelineItemProps,
  TooltipProps,
} from '../core/components';
import { useControllableState } from '../core/useControllableState';
import './components.css';

export function Alert({
  title,
  children,
  intent = 'info',
  variant = 'outline',
  icon,
  action,
  className,
  style,
}: AlertProps & WebStyleProps) {
  applyTheme();
  return (
    <div
      className={cx('haquick-alert', className)}
      role="alert"
      data-intent={intent}
      data-variant={variant}
      style={style}
    >
      {icon}
      <div className="haquick-alert-content">
        {title ? <p className="haquick-alert-title">{title}</p> : null}
        {typeof children === 'string' ? <p className="haquick-alert-body">{children}</p> : children}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  intent = 'neutral',
  action,
  className,
  style,
}: EmptyStateProps & WebStyleProps) {
  applyTheme();
  return (
    <div className={cx('haquick-empty', className)} style={style}>
      {icon ? (
        <div className="haquick-glyph" data-intent={intent}>
          {icon}
        </div>
      ) : null}
      <div className="haquick-empty-body">
        <Typography variant="h6" align="center">
          {title}
        </Typography>
        {description ? (
          <Typography variant="body2" intent="neutral" align="center">
            {description}
          </Typography>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function List({
  children,
  width,
  className,
  style,
}: { children?: ReactNode; width?: number } & WebStyleProps) {
  applyTheme();
  const items = Children.toArray(children).filter(isValidElement);

  return (
    <div className={cx('haquick-list', className)} style={{ width, ...style }}>
      {items.map((item, i) =>
        cloneElement(item as ReactElement<ListItemProps>, { first: i === 0 })
      )}
    </div>
  );
}

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  onPress,
  first,
  className,
  style,
}: ListItemProps & WebStyleProps) {
  const content = (
    <>
      {leading}
      <div className="haquick-li-body">
        {typeof title === 'string' ? <Typography variant="subtitle2">{title}</Typography> : title}
        {typeof subtitle === 'string' ? (
          <Typography variant="body2" intent="neutral">
            {subtitle}
          </Typography>
        ) : (
          subtitle
        )}
      </div>
      {trailing}
    </>
  );

  return onPress ? (
    <button
      type="button"
      className={cx('haquick-li', className)}
      data-first={first || undefined}
      data-pressable="true"
      onClick={onPress}
      style={style}
    >
      {content}
    </button>
  ) : (
    <div className={cx('haquick-li', className)} data-first={first || undefined} style={style}>
      {content}
    </div>
  );
}

export function Timeline({ children, className, style }: { children?: ReactNode } & WebStyleProps) {
  applyTheme();
  const items = Children.toArray(children).filter(isValidElement);

  return (
    <div className={cx('haquick-tl', className)} style={style}>
      {items.map((item, i) =>
        cloneElement(item as ReactElement<TimelineItemProps>, { last: i === items.length - 1 })
      )}
    </div>
  );
}

export function TimelineItem({
  title,
  subtitle,
  children,
  intent = 'primary',
  variant = 'filled',
  size = 'md',
  last,
  className,
  style,
}: TimelineItemProps & WebStyleProps) {
  const d = TIMELINE_DOT[size];
  return (
    <div className={cx('haquick-tl-item', className)} data-last={last || undefined} style={style}>
      <div className="haquick-tl-col">
        <span className="haquick-dot" data-intent={intent} data-variant={variant} style={{ width: d, height: d }} />
        {!last ? <span className="haquick-tl-line" /> : null}
      </div>
      <div className="haquick-tl-body">
        {typeof title === 'string' ? <Typography variant="subtitle2">{title}</Typography> : title}
        {typeof subtitle === 'string' ? (
          <Typography variant="caption" intent="neutral">
            {subtitle}
          </Typography>
        ) : (
          subtitle
        )}
        {children}
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  onBack,
  leading,
  actions,
  divided,
  className,
  style,
}: PageHeaderProps & WebStyleProps) {
  applyTheme();
  return (
    <div className={cx('haquick-ph', className)} data-divided={divided || undefined} style={style}>
      {onBack ? (
        <IconButton label="Voltar" onPress={onBack}>
          ←
        </IconButton>
      ) : null}
      {leading}
      <div className="haquick-ph-body">
        {typeof title === 'string' ? <Typography variant="h4">{title}</Typography> : title}
        {typeof subtitle === 'string' ? (
          <Typography variant="body2" intent="neutral">
            {subtitle}
          </Typography>
        ) : (
          subtitle
        )}
      </div>
      {actions ? <div className="haquick-ph-actions">{actions}</div> : null}
    </div>
  );
}

export function StatCard({ label, value, hint, intent, trailing, className, style }: StatCardProps & WebStyleProps) {
  applyTheme();
  return (
    <div className={cx('haquick-card haquick-stat', className)} data-raised="1" style={style}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Typography variant="caption" intent="neutral">
            {label}
          </Typography>
          {typeof value === 'string' || typeof value === 'number' ? (
            <span className="haquick-txt haquick-stat-value" data-intent={intent}>
              {value}
            </span>
          ) : (
            value
          )}
        </div>
        {trailing}
      </div>
      {hint ? (
        <Typography variant="caption" intent="neutral">
          {hint}
        </Typography>
      ) : null}
    </div>
  );
}

export function Fade({
  children,
  visible = true,
  speed = 'medium',
  unmountOnExit,
  className,
  style,
}: FadeProps & WebStyleProps) {
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      return;
    }
    if (!unmountOnExit) return;
    const t = setTimeout(() => setMounted(false), DURATIONS[speed]);
    return () => clearTimeout(t);
  }, [visible, unmountOnExit, speed]);

  if (!mounted) return null;

  return (
    <div
      className={cx('haquick-fade', className)}
      style={{ opacity: visible ? 1 : 0, ['--dur' as string]: `${DURATIONS[speed]}ms`, ...style }}
    >
      {children}
    </div>
  );
}

export function Collapse({ children, open = false, speed = 'medium', className, style }: CollapseProps & WebStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setMeasuredHeight(el.scrollHeight));
    ro.observe(el);
    setMeasuredHeight(el.scrollHeight);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      className={cx('haquick-collapse', className)}
      style={{ height: open ? measuredHeight : 0, ['--dur' as string]: `${DURATIONS[speed]}ms`, ...style }}
    >
      <div ref={ref}>{children}</div>
    </div>
  );
}

export function Accordion({ children, className, style }: { children?: ReactNode } & WebStyleProps) {
  applyTheme();
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <div className={cx('haquick-acc', className)} style={style}>
      {items.map((item, i) =>
        cloneElement(item as ReactElement<AccordionItemProps>, { first: i === 0 })
      )}
    </div>
  );
}

export function AccordionItem({
  title,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  disabled,
  first,
  className,
  style,
}: AccordionItemProps & WebStyleProps) {
  const [isOpen, setIsOpen] = useControllableState(open, defaultOpen, onOpenChange);

  return (
    <div
      className={cx('haquick-acc-item', className)}
      data-first={first || undefined}
      data-disabled={disabled ? 'true' : undefined}
      style={style}
    >
      <button
        type="button"
        className="haquick-acc-head"
        aria-expanded={isOpen}
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
      >
        {typeof title === 'string' ? <Typography variant="subtitle2">{title}</Typography> : title}
        <span className="haquick-acc-chev">⌄</span>
      </button>

      <Collapse open={isOpen} speed="quick">
        <div className="haquick-acc-body">
          {typeof children === 'string' ? (
            <Typography variant="body2" intent="neutral">
              {children}
            </Typography>
          ) : (
            children
          )}
        </div>
      </Collapse>
    </div>
  );
}

export function Tooltip({ children, label, placement = 'top', className, style }: TooltipProps & WebStyleProps) {
  applyTheme();
  return (
    <RadixTooltip.Provider delayDuration={200}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            className={cx('haquick-tip', className)}
            side={placement}
            sideOffset={6}
            style={style}
          >
            {label}
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
