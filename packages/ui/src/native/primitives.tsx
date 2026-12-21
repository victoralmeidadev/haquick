import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import {
  AVATAR_SIZES,
  BADGE_SIZES,
  CHIP_SIZES,
  ICON_BUTTON_SIZES,
  LABEL_FONT,
  LINK_FONT,
  SPACER_SIZES,
  VARIANT_SLOTS,
  slot,
} from '../core/scales';
import { themeColor, useShadowScale, useTheme, useThemeConfig } from './theme';
import { useOverrides } from './overrides';
import type { NativeStyleProps, NativeTextStyleProps } from './props';
import { TYPOGRAPHY } from '../core/typography';
import type { ShadowStyle } from '../tokens/shadows';
import { FILL_NATIVE } from '../core/layout';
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

export function Typography({
  variant = 'body1',
  intent,
  children,
  align,
  color,
  style,
}: TypographyProps & NativeTextStyleProps) {
  const theme = useTheme();
  const parts = useOverrides('Typography');
  const t = TYPOGRAPHY[variant];

  const computed: StyleProp<TextStyle> = {
    fontSize: t.size,
    lineHeight: t.line,
    fontWeight: t.weight,
    textTransform: t.transform,
    letterSpacing: t.spacing,
    textAlign: align,
    color: color ?? (intent ? themeColor(theme, intent) : theme.color),
  };

  return <Text style={[computed, parts.root, style]}>{children}</Text>;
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
  style,
}: CardProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape, shadows } = useThemeConfig();
  const shadowScale = useShadowScale();
  const parts = useOverrides('Card');
  const base = raised > 0 ? (shadows[raised] as ShadowStyle) : null;
  const shadow = base
    ? {
        ...base,
        shadowColor: themeColor(theme, 'shadowColor'),
        shadowOpacity: base.shadowOpacity * shadowScale,
      }
    : null;

  const surface = (pressed: boolean) => [
        {
          backgroundColor: pressed ? theme.backgroundPress : theme.background,
          borderColor: theme.borderColor,
          borderWidth: shape.borderWidth,
          borderRadius: radii.radiusLg,
          padding: padding !== undefined ? space(padding) : 16,
          gap: space(gap),
          width,
          maxWidth,
          ...(fill ? FILL_NATIVE : null),
          opacity: disabled ? 0.5 : 1,
        },
        shadow,
        parts.root,
        style,
      ];

  if (!onPress) return <View style={surface(false)}>{children}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => surface(pressed)}
    >
      {children}
    </Pressable>
  );
}

type PartProps = { children?: React.ReactNode } & NativeStyleProps;

export function CardHeader({ children, style }: PartProps) {
  const parts = useOverrides('Card');
  return <View style={[styles.cardHead, parts.header, style]}>{children}</View>;
}

export function CardContent({ children, style }: PartProps) {
  const parts = useOverrides('Card');
  return <View style={[styles.cardContent, parts.content, style]}>{children}</View>;
}

export function CardFooter({
  children,
  divided,
  justify = 'start',
  style,
}: PartProps & {
  divided?: boolean;
  justify?: 'start' | 'center' | 'end' | 'between';
}) {
  const theme = useTheme();
  const { shape } = useThemeConfig();
  const parts = useOverrides('Card');
  const map = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' } as const;
  return (
    <View
      style={[
        styles.cardFoot,
        { justifyContent: map[justify] },
        divided ? { borderTopWidth: shape.borderWidth, borderTopColor: theme.borderColor } : null,
        parts.footer,
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function CardTitle({ children, subtitle, style }: PartProps & { subtitle?: React.ReactNode }) {
  const parts = useOverrides('Card');
  return (
    <View style={[{ flex: 1, gap: 2 }, parts.title, style]}>
      <Typography variant="h6">{children}</Typography>
      {subtitle ? (
        <Typography variant="body2" intent="neutral">
          {subtitle}
        </Typography>
      ) : null}
    </View>
  );
}

export function CardMedia({
  src,
  alt,
  height = 160,
  style,
}: { src: string; alt?: string; height?: number } & NativeStyleProps) {
  const theme = useTheme();
  const parts = useOverrides('Card');
  return (
    <View
      style={[
        { height, overflow: 'hidden', backgroundColor: theme.borderColor, width: '100%' },
        parts.media,
        style,
      ]}
    >
      <Image source={{ uri: src }} accessibilityLabel={alt} resizeMode="cover" style={styles.fill} />
    </View>
  );
}

export function Badge({ children, intent = 'primary', size = 'md', style }: BadgeProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii } = useThemeConfig();
  const parts = useOverrides('Badge');
  const s = BADGE_SIZES[size];
  return (
    <View style={styles.badgeRow}>
      <View
        style={[
          { paddingHorizontal: s.padX, paddingVertical: s.padY },
          { backgroundColor: themeColor(theme, intent), borderRadius: radii.radiusFull },
          parts.root,
          style,
        ]}
      >
        <Text style={[styles.badgeText, { fontSize: s.font, lineHeight: s.line, color: themeColor(theme, `${intent}ContrastText`) }]}>{children}</Text>
      </View>
    </View>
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
  style,
}: ChipProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('Chip');
  const slots = VARIANT_SLOTS[variant];
  const s = CHIP_SIZES[size];

  const background = slots.bg === null ? 'transparent' : themeColor(theme, slot(intent, slots.bg));
  const text = themeColor(theme, slot(intent, slots.fg));

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? { disabled: !!disabled } : undefined}
      disabled={disabled || !onPress}
      onPress={onPress}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          alignSelf: 'flex-start',
          gap: 8,
          paddingVertical: s.padY,
          paddingHorizontal: s.padX,
          borderRadius: radii.radiusFull,
          borderWidth: shape.borderWidth,
          borderColor: themeColor(theme, slot(intent, slots.border)) ?? 'transparent',
          backgroundColor: background,
          opacity: disabled ? 0.5 : 1,
        },
        parts.root,
        style,
      ]}
    >
      {leading}
      <Text style={{ fontSize: s.font, lineHeight: s.line, fontWeight: '500', color: text }}>
        {children}
      </Text>
      {onRemove ? (
        <Pressable
          onPress={onRemove}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel="Remover"
          hitSlop={8}
        >
          <Text style={{ fontSize: s.font, fontWeight: '700', color: text }}>✕</Text>
        </Pressable>
      ) : null}
    </Pressable>
  );
}

export function Avatar({
  src,
  initials,
  label,
  intent = 'primary',
  size = 'md',
  style,
}: AvatarProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii } = useThemeConfig();
  const parts = useOverrides('Avatar');
  const s = AVATAR_SIZES[size];

  return (
    <View
      style={[
        {
          width: s.box,
          height: s.box,
          borderRadius: radii.radiusFull,
          backgroundColor: themeColor(theme, intent),
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        },
        parts.root,
        style,
      ]}
    >
      {src ? (
        <Image source={{ uri: src }} accessibilityLabel={label} resizeMode="cover" style={styles.fill} />
      ) : (
        <Text style={{ fontSize: s.font, fontWeight: '700', color: themeColor(theme, `${intent}ContrastText`) }}>
          {initials}
        </Text>
      )}
    </View>
  );
}

export function Skeleton({ variant = 'text', width, height, style }: SkeletonProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii } = useThemeConfig();
  const parts = useOverrides('Skeleton');
  const base =
    variant === 'text'
      ? { height: 14, borderRadius: radii.radiusXs, width: '100%' as const }
      : variant === 'circular'
        ? { width: 40, height: 40, borderRadius: radii.radiusFull }
        : { width: '100%' as const, height: 80, borderRadius: radii.radiusMd };

  return <View style={[base, { backgroundColor: theme.borderColor }, { width, height }, parts.root, style]} />;
}

export function Divider({ orientation = 'horizontal', style }: DividerProps & NativeStyleProps) {
  const theme = useTheme();
  const parts = useOverrides('Divider');
  return (
    <View
      style={[
        orientation === 'horizontal'
          ? { height: 1, width: '100%', backgroundColor: theme.borderColor }
          : { width: 1, height: '100%', backgroundColor: theme.borderColor },
        parts.root,
        style,
      ]}
    />
  );
}

export function Spacer({ size = 'md', fill, style }: SpacerProps & NativeStyleProps) {
  const parts = useOverrides('Spacer');
  const v = SPACER_SIZES[size];
  return <View style={[{ width: v, height: v, flexGrow: fill ? 1 : undefined }, parts.root, style]} />;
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
  style,
}: IconButtonProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('IconButton');
  const slots = VARIANT_SLOTS[variant];
  const s = ICON_BUTTON_SIZES[size];
  const text = themeColor(theme, slot(intent, slots.fg));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        {
          width: s.box,
          height: s.box,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: rounded ? radii.radiusMd : radii.radiusFull,
          borderWidth: shape.borderWidth,
          borderColor: themeColor(theme, slot(intent, slots.border)) ?? 'transparent',
          backgroundColor: slots.bg === null ? 'transparent' : themeColor(theme, slot(intent, slots.bg)),
          opacity: disabled ? 0.5 : 1,
        },
        parts.root,
        style,
      ]}
    >
      {typeof children === 'string' ? (
        <Text style={{ fontSize: s.font, fontWeight: '600', color: text }}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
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
  style,
}: LinkProps & NativeStyleProps) {
  const theme = useTheme();
  const parts = useOverrides('Link');
  const f = LINK_FONT[size];

  // Sem onPress, `href` abre no navegador do sistema — é o par do <a> da web.
  const press = onPress ?? (href ? () => void Linking.openURL(href) : undefined);

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={press}
      style={style}
    >
      {/* Na web a raiz é o próprio <a>, um elemento de texto: o override de
          root vai no Text para color e fontWeight terem o mesmo efeito. */}
      <Text
        style={[
          {
            fontSize: f.size,
            lineHeight: f.line,
            fontWeight: '500',
            color: themeColor(theme, intent),
            textDecorationLine: underline === 'always' ? 'underline' : 'none',
            opacity: disabled ? 0.5 : 1,
          },
          parts.root,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}

export function Label({ children, required, size = 'md', htmlFor, style }: LabelProps & NativeTextStyleProps) {
  void htmlFor;
  const theme = useTheme();
  const parts = useOverrides('Label');
  const f = LABEL_FONT[size];
  return (
    <Text
      style={[{ fontSize: f.size, lineHeight: f.line, fontWeight: '600', color: theme.color }, parts.root, style]}
    >
      {children}
      {required ? <Text style={[{ color: themeColor(theme, 'error') }, parts.required]}> *</Text> : null}
    </Text>
  );
}

export function HelperText({ children, error, style }: HelperTextProps & NativeTextStyleProps) {
  const theme = useTheme();
  const parts = useOverrides('HelperText');
  return (
    <Text
      style={[
        { fontSize: 12, lineHeight: 16, color: themeColor(theme, error ? 'error' : 'neutral') },
        parts.root,
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  fill: { width: '100%', height: '100%' },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 12 },
  cardContent: { flexDirection: 'column', gap: 8 },
  cardFoot: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 12 },
  badgeRow: { flexDirection: 'row' },
  badgeText: { fontWeight: '600' },
});
