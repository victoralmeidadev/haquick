import { useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { themeColor, useTheme, useThemeConfig } from './theme';
import { useOverrides } from './overrides';
import type { NativeStyleProps } from './props';
import { BUTTON_SIZES, VARIANT_SLOTS, slot } from '../core/scales';
import type { ButtonProps } from '../core/types';

function Icon({
  children,
  color,
  size,
  style,
}: {
  children: ReactNode;
  color?: string;
  size: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.icon, style]}>
      {typeof children === 'string' ? <Text style={{ color, fontSize: size }}>{children}</Text> : children}
    </View>
  );
}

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
  style,
}: ButtonProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('Button');
  const [pressed, setPressed] = useState(false);

  const slots = VARIANT_SLOTS[variant];
  const dims = BUTTON_SIZES[size];

  const transparent = slots.bg === null;
  const baseBackground = transparent ? 'transparent' : themeColor(theme, slot(intent, slots.bg));
  const pressBackground = transparent
    ? theme.backgroundPress
    : themeColor(theme, slot(intent, slots.bg === 'Soft' ? 'SoftHover' : 'Press'));

  const text = themeColor(theme, slot(intent, slots.fg));
  const isText = typeof children === 'string' || typeof children === 'number';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!(disabled || loading), busy: !!loading }}
      disabled={disabled || loading}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[
        styles.base,
        {
          paddingVertical: dims.padY,
          paddingHorizontal: dims.padX,
          borderWidth: shape.borderWidth,
          borderRadius: size === 'sm' ? radii.radiusSm : radii.radiusMd,
          backgroundColor: pressed ? pressBackground : baseBackground,
          borderColor: themeColor(theme, slot(intent, slots.border)) ?? 'transparent',
          opacity: disabled || loading ? 0.5 : 1,
        },
        fullWidth ? styles.full : null,
        parts.root,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={text} />
      ) : startIcon ? (
        <Icon color={text} size={dims.font} style={parts.icon}>
          {startIcon}
        </Icon>
      ) : null}

      {children == null ? null : isText ? (
        <Text style={[styles.text, { fontSize: dims.font, lineHeight: dims.line, color: text }, parts.label]}>
          {children}
        </Text>
      ) : (
        children
      )}

      {endIcon ? (
        <Icon color={text} size={dims.font} style={parts.icon}>
          {endIcon}
        </Icon>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    alignSelf: 'flex-start',
  },
  full: { alignSelf: 'stretch', width: '100%' },
  text: { fontWeight: '600' },
  icon: { alignItems: 'center', justifyContent: 'center' },
});

export const ButtonRow = View;
