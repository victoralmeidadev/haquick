import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { TYPOGRAPHY } from '../core/typography';
import { DURATIONS, ICON_BUTTON_SIZES, TIMELINE_DOT, VARIANT_SLOTS, slot } from '../core/scales';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { themeColor, useTheme, useThemeConfig } from './theme';
import { useOverrides } from './overrides';
import type { NativeStyleProps } from './props';
import { IconButton, Typography } from './primitives';
import { useControllableState } from '../core/useControllableState';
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
} from '../core/components';

export function Alert({
  title,
  children,
  intent = 'info',
  variant = 'outline',
  icon,
  action,
  style,
}: AlertProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('Alert');

  const outlined = variant === 'outline';
  const slots = VARIANT_SLOTS[variant === 'outline' ? 'ghost' : variant];
  const background = outlined ? theme.background : themeColor(theme, slot(intent, slots.bg));
  const text = outlined ? theme.color : themeColor(theme, slot(intent, slots.fg));
  const titleColor = outlined ? themeColor(theme, intent) : text;

  return (
    <View
      accessibilityRole="alert"
      style={[
        {
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: 12,
          padding: 12,
          borderRadius: radii.radiusMd,
          borderWidth: shape.borderWidth,
          borderLeftWidth: shape.borderWidth * 4,
          borderColor: outlined ? themeColor(theme, intent) : background,
          backgroundColor: background,
        },
        parts.root,
        style,
      ]}
    >
      {icon}
      <View style={[{ flex: 1, gap: 4 }, parts.content]}>
        {title ? (
          <Typography variant="subtitle2" color={titleColor} style={parts.title}>
            {title}
          </Typography>
        ) : null}
        {typeof children === 'string' ? (
          <Typography variant="body2" color={text} style={parts.body}>
            {children}
          </Typography>
        ) : (
          children
        )}
      </View>
      {action}
    </View>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  intent = 'neutral',
  action,
  style,
}: EmptyStateProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii } = useThemeConfig();
  const parts = useOverrides('EmptyState');
  return (
    <View style={[styles.empty, parts.root, style]}>
      {icon ? (
        <View
          style={[
            {
              width: 56,
              height: 56,
              borderRadius: radii.radiusFull,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: themeColor(theme, `${intent}Soft`),
            },
            parts.glyph,
          ]}
        >
          {typeof icon === 'string' ? (
            <Typography variant="h5" intent={intent}>
              {icon}
            </Typography>
          ) : (
            icon
          )}
        </View>
      ) : null}
      <View style={[{ alignItems: 'center', gap: 4, maxWidth: 380 }, parts.body]}>
        <Typography variant="h6" align="center">
          {title}
        </Typography>
        {description ? (
          <Typography variant="body2" intent="neutral" align="center">
            {description}
          </Typography>
        ) : null}
      </View>
      {/* O View absorve o `alignSelf: flex-start` do Button, que venceria o `alignItems` daqui. */}
      {action ? <View style={styles.emptyAction}>{action}</View> : null}
    </View>
  );
}

export function List({ children, width, style }: { children?: ReactNode; width?: number } & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('List');
  const items = Children.toArray(children).filter(isValidElement);

  return (
    <View
      style={[
        {
          width,
          overflow: 'hidden',
          backgroundColor: theme.background,
          borderWidth: shape.borderWidth,
          borderColor: theme.borderColor,
          borderRadius: radii.radiusMd,
        },
        parts.root,
        style,
      ]}
    >
      {items.map((item, i) => cloneElement(item as ReactElement<ListItemProps>, { first: i === 0 }))}
    </View>
  );
}

export function ListItem({
  title,
  subtitle,
  leading,
  trailing,
  onPress,
  first,
  style,
}: ListItemProps & NativeStyleProps) {
  const theme = useTheme();
  const { shape } = useThemeConfig();
  const parts = useOverrides('ListItem');
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          padding: 12,
          borderTopWidth: first ? 0 : shape.borderWidth,
          borderTopColor: theme.borderColor,
        },
        parts.root,
        style,
      ]}
    >
      {leading}
      <View style={[{ flex: 1, gap: 2 }, parts.body]}>
        {typeof title === 'string' ? <Typography variant="subtitle2">{title}</Typography> : title}
        {typeof subtitle === 'string' ? (
          <Typography variant="body2" intent="neutral">
            {subtitle}
          </Typography>
        ) : (
          subtitle
        )}
      </View>
      {trailing}
    </Pressable>
  );
}

export function Timeline({ children, style }: { children?: ReactNode } & NativeStyleProps) {
  const parts = useOverrides('Timeline');
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <View style={[parts.root, style]}>
      {items.map((item, i) =>
        cloneElement(item as ReactElement<TimelineItemProps>, { last: i === items.length - 1 })
      )}
    </View>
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
  style,
}: TimelineItemProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('TimelineItem');
  const d = TIMELINE_DOT[size];
  const intentColor = themeColor(theme, intent);

  return (
    <View style={[{ flexDirection: 'row', gap: 12 }, parts.root, style]}>
      <View style={[{ alignItems: 'center', width: TIMELINE_DOT.lg }, parts.column]}>
        <View
          style={[
            {
              width: d,
              height: d,
              marginTop: 3,
              borderRadius: radii.radiusFull,
              borderWidth: shape.controlBorderWidth,
              borderColor: intentColor,
              backgroundColor: variant === 'filled' ? intentColor : theme.background,
            },
            parts.dot,
          ]}
        />
        {!last ? (
          <View
            style={[
              {
                flexGrow: 1,
                width: shape.borderWidth,
                minHeight: 16,
                marginTop: 4,
                backgroundColor: theme.borderColor,
              },
              parts.line,
            ]}
          />
        ) : null}
      </View>

      <View style={[{ flex: 1, gap: 2, paddingBottom: last ? 0 : 16 }, parts.body]}>
        {typeof title === 'string' ? <Typography variant="subtitle2">{title}</Typography> : title}
        {typeof subtitle === 'string' ? (
          <Typography variant="caption" intent="neutral">
            {subtitle}
          </Typography>
        ) : (
          subtitle
        )}
        {children}
      </View>
    </View>
  );
}

export function PageHeader({
  title,
  subtitle,
  onBack,
  leading,
  actions,
  divided,
  style,
}: PageHeaderProps & NativeStyleProps) {
  const theme = useTheme();
  const { shape } = useThemeConfig();
  const parts = useOverrides('PageHeader');
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: 12,
          paddingBottom: 16,
          borderBottomWidth: divided ? shape.borderWidth : 0,
          borderBottomColor: theme.borderColor,
        },
        parts.root,
        style,
      ]}
    >
      {onBack ? (
        <IconButton
          label="Voltar"
          onPress={onBack}
          style={typeof title === 'string' ? styles.backAligned : undefined}
        >
          <View style={[styles.backChevron, { borderColor: theme.color }]} />
        </IconButton>
      ) : null}
      {leading}
      <View style={[{ flex: 1, gap: 2 }, parts.body]}>
        {typeof title === 'string' ? <Typography variant="h4">{title}</Typography> : title}
        {typeof subtitle === 'string' ? (
          <Typography variant="body2" intent="neutral">
            {subtitle}
          </Typography>
        ) : (
          subtitle
        )}
      </View>
      {actions ? (
        <View style={[{ flexDirection: 'row', gap: 8, alignItems: 'center' }, parts.actions]}>{actions}</View>
      ) : null}
    </View>
  );
}

export function StatCard({ label, value, hint, intent, trailing, style }: StatCardProps & NativeStyleProps) {
  const parts = useOverrides('StatCard');
  return (
    <View style={[{ flexGrow: 1, flexBasis: 180, gap: 8 }, parts.root, style]}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <Typography variant="caption" intent="neutral">
            {label}
          </Typography>
          {typeof value === 'string' || typeof value === 'number' ? (
            <Typography variant="h3" intent={intent} style={parts.value}>
              {value}
            </Typography>
          ) : (
            value
          )}
        </View>
        {trailing}
      </View>
      {hint ? (
        <Typography variant="caption" intent="neutral">
          {hint}
        </Typography>
      ) : null}
    </View>
  );
}

export function Fade({
  children,
  visible = true,
  speed = 'medium',
  unmountOnExit,
  style,
}: FadeProps & NativeStyleProps) {
  const parts = useOverrides('Fade');
  const [mounted, setMounted] = useState(visible);
  const [opacity] = useState(() => new Animated.Value(visible ? 1 : 0));

  useEffect(() => {
    if (visible) setMounted(true);

    Animated.timing(opacity, {
      toValue: visible ? 1 : 0,
      duration: DURATIONS[speed],
      useNativeDriver: true,
    }).start(() => {
      if (!visible && unmountOnExit) setMounted(false);
    });
  }, [visible, unmountOnExit, speed, opacity]);

  if (!mounted) return null;

  return <Animated.View style={[parts.root, style, { opacity }]}>{children}</Animated.View>;
}

export function Collapse({ children, open = false, speed = 'medium', style }: CollapseProps & NativeStyleProps) {
  const parts = useOverrides('Collapse');
  const [measuredHeight, setMeasuredHeight] = useState(0);
  const [animated] = useState(() => new Animated.Value(open ? 1 : 0));

  useEffect(() => {
    Animated.timing(animated, {
      toValue: open ? 1 : 0,
      duration: DURATIONS[speed],
      useNativeDriver: false,
    }).start();
  }, [open, speed, animated]);

  return (
    <Animated.View
      style={[
        parts.root,
        style,
        {
          overflow: 'hidden',
          height: animated.interpolate({ inputRange: [0, 1], outputRange: [0, measuredHeight] }),
        },
      ]}
    >
      <View onLayout={(e) => setMeasuredHeight(e.nativeEvent.layout.height)}>{children}</View>
    </Animated.View>
  );
}

export function Accordion({ children, style }: { children?: ReactNode } & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('Accordion');
  const items = Children.toArray(children).filter(isValidElement);

  return (
    <View
      style={[
        {
          overflow: 'hidden',
          backgroundColor: theme.background,
          borderWidth: shape.borderWidth,
          borderColor: theme.borderColor,
          borderRadius: radii.radiusMd,
        },
        parts.root,
        style,
      ]}
    >
      {items.map((item, i) =>
        cloneElement(item as ReactElement<AccordionItemProps>, { first: i === 0 })
      )}
    </View>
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
  style,
}: AccordionItemProps & NativeStyleProps) {
  const theme = useTheme();
  const { shape } = useThemeConfig();
  const parts = useOverrides('AccordionItem');
  const [isOpen, setIsOpen] = useControllableState(open, defaultOpen, onOpenChange);

  return (
    <View
      style={[
        {
          borderTopWidth: first ? 0 : shape.borderWidth,
          borderTopColor: theme.borderColor,
          opacity: disabled ? 0.5 : 1,
        },
        parts.root,
        style,
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen, disabled: !!disabled }}
        disabled={disabled}
        onPress={() => setIsOpen(!isOpen)}
        style={[styles.accHead, parts.header]}
      >
        {typeof title === 'string' ? <Typography variant="subtitle2">{title}</Typography> : title}
        <View style={{ transform: [{ rotate: isOpen ? '180deg' : '0deg' }] }}>
          <Typography variant="body2" intent="neutral">
            ⌄
          </Typography>
        </View>
      </Pressable>

      <Collapse open={isOpen} speed="quick">
        <View style={[{ paddingHorizontal: 16, paddingBottom: 16 }, parts.body]}>
          {typeof children === 'string' ? (
            <Typography variant="body2" intent="neutral">
              {children}
            </Typography>
          ) : (
            children
          )}
        </View>
      </Collapse>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyAction: { alignItems: 'center', gap: 12 },
  // Centraliza o botão na primeira linha do título (h4), que é mais baixa que ele.
  backAligned: { marginTop: (TYPOGRAPHY.h4.line - ICON_BUTTON_SIZES.md.box) / 2 },
  // Seta desenhada: um caractere depende da fonte para o tamanho e a linha de base.
  backChevron: {
    width: 12,
    height: 12,
    marginLeft: 5,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    transform: [{ rotate: '45deg' }],
  },
  empty: { alignItems: 'center', justifyContent: 'center', gap: 12, paddingVertical: 48, paddingHorizontal: 24 },
  accHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});
