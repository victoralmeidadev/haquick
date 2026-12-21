import { ScrollView, StyleSheet, View } from 'react-native';
import { SCREEN_PADDING, type ScreenProps } from '../core/layout';
import { useTheme } from './theme';
import { useOverrides } from './overrides';
import type { NativeStyleProps } from './props';

export function Screen({
  children,
  maxWidth,
  padded = true,
  scroll = true,
  style,
}: ScreenProps & NativeStyleProps) {
  const theme = useTheme();
  const parts = useOverrides('Screen');
  const padding = padded ? SCREEN_PADDING : 0;

  const content = (
    <View style={[styles.inner, { maxWidth }, parts.inner]}>{children}</View>
  );

  if (!scroll) {
    return (
      <View style={[styles.root, { backgroundColor: theme.background, padding: padding }, parts.root, style]}>
        {content}
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: theme.background }, parts.root, style]}
      contentContainerStyle={{ padding: padding, flexGrow: 1 }}
    >
      {content}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  inner: { flexGrow: 1, width: '100%', alignSelf: 'center' },
});
