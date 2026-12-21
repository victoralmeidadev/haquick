import { View } from 'react-native';
import { ALIGN_CSS, FILL_NATIVE, JUSTIFY_CSS, type StackProps } from '../core/layout';
import { space } from '../tokens/spacing';
import { useOverrides } from './overrides';
import type { NativeStyleProps } from './props';

type Props = StackProps & NativeStyleProps;

function stackStyle(direction: 'row' | 'column', p: StackProps) {
  return {
    flexDirection: direction,
    gap: space(p.gap),
    padding: space(p.padding),
    alignItems: p.align ? (ALIGN_CSS[p.align] as 'center') : undefined,
    justifyContent: p.justify ? (JUSTIFY_CSS[p.justify] as 'center') : undefined,
    flexWrap: p.wrap ? ('wrap' as const) : undefined,
    ...(p.fill ? FILL_NATIVE : null),
    width: p.width,
    maxWidth: p.maxWidth,
  };
}

export function XStack({ children, style, ...p }: Props) {
  const parts = useOverrides('Stack');
  return <View style={[stackStyle('row', p), parts.root, style]}>{children}</View>;
}

export function YStack({ children, style, ...p }: Props) {
  const parts = useOverrides('Stack');
  return <View style={[stackStyle('column', p), parts.root, style]}>{children}</View>;
}

export const Stack = YStack;
