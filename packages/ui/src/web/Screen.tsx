import { SCREEN_PADDING, type ScreenProps } from '../core/layout';
import { applyTheme } from './theme';
import { cx, type WebStyleProps } from './props';
import './components.css';

export function Screen({
  children,
  maxWidth,
  padded = true,
  scroll,
  className,
  style,
}: ScreenProps & WebStyleProps) {
  void scroll;
  applyTheme();

  return (
    <div
      className={cx('haquick-screen', className)}
      style={{ padding: padded ? SCREEN_PADDING : 0, ...style }}
    >
      <div className="haquick-screen-inner" style={{ maxWidth }}>
        {children}
      </div>
    </div>
  );
}
