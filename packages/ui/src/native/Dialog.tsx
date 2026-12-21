import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { themeColor, useShadowScale, useTheme, useThemeConfig } from './theme';
import { useOverrides } from './overrides';
import type { NativeStyleProps } from './props';
import type { ShadowStyle } from '../tokens/shadows';
import type { DialogProps } from '../core/types';

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  style,
}: DialogProps & NativeStyleProps) {
  const theme = useTheme();
  const { radii, shape, shadows } = useThemeConfig();
  const shadowScale = useShadowScale();
  const parts = useOverrides('Dialog');

  const close = () => onOpenChange?.(false);
  const shadow = shadows[4] as ShadowStyle;

  return (
    <Modal
      visible={!!open}
      transparent
      animationType="fade"
      onRequestClose={close}
      accessibilityViewIsModal
    >
      {/* Clique fora fecha — o equivalente ao overlay do Radix. */}
      <Pressable style={[styles.overlay, parts.overlay]} onPress={close}>
        <Pressable
          onPress={() => {}}
          style={[
            styles.card,
            {
              backgroundColor: theme.background,
              borderColor: theme.borderColor,
              borderWidth: shape.borderWidth,
              borderRadius: radii.radiusLg,
              ...shadow,
              shadowColor: themeColor(theme, 'shadowColor'),
              shadowOpacity: shadow.shadowOpacity * shadowScale,
            },
            parts.root,
            style,
          ]}
        >
          <Text style={[styles.title, { color: theme.color }, parts.title]}>{title}</Text>

          {description ? (
            <Text style={[styles.description, { color: themeColor(theme, 'neutral') }, parts.description]}>
              {description}
            </Text>
          ) : null}

          {children}

          {footer ? <View style={[styles.footer, parts.footer]}>{footer}</View> : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    padding: 20,
    gap: 12,
  },
  title: { fontSize: 20, lineHeight: 28, fontWeight: '600' },
  description: { fontSize: 13, lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, paddingTop: 8 },
});
