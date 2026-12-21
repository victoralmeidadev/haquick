import type { CSSProperties } from 'react';
import { ALIGN_CSS, JUSTIFY_CSS, type StackProps } from '../core/layout';
import { space } from '../tokens/spacing';
import { cx, type WebStyleProps } from './props';
import './components.css';

type Props = StackProps & WebStyleProps;

function stackStyle(p: StackProps): CSSProperties {
  return {
    gap: space(p.gap),
    padding: space(p.padding),
    alignItems: p.align ? ALIGN_CSS[p.align] : undefined,
    justifyContent: p.justify ? JUSTIFY_CSS[p.justify] : undefined,
    flexWrap: p.wrap ? 'wrap' : undefined,
    flexGrow: p.fill ? 1 : undefined,
    width: p.width,
    maxWidth: p.maxWidth,
  };
}

function StackOf(direction: 'row' | 'column') {
  return function Stack({ children, className, style, ...p }: Props) {
    return (
      <div
        className={cx('haquick-stack', className)}
        data-direction={direction}
        style={{ ...stackStyle(p), ...style }}
      >
        {children}
      </div>
    );
  };
}

export const XStack = StackOf('row');
export const YStack = StackOf('column');
export const Stack = YStack;
