import { forwardRef, useCallback, useEffect, useMemo, useRef, type ComponentProps, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type GorhomBottomSheet from '@gorhom/bottom-sheet';
import type { BottomSheetBackdropProps, BottomSheetModal as GorhomModal } from '@gorhom/bottom-sheet';
import { loadSheetModules } from './sheetModules';
import { useTheme, useThemeConfig } from './theme';
import { useOverrides } from './overrides';
import type { NativeStyleProps } from './props';
import { useControllableState } from '../core/useControllableState';
import {
  DEFAULT_SNAP_POINTS,
  sheetAction,
  type BottomSheetProps,
  type SnapPoint,
} from '../core/sheet';
import { Typography } from './primitives';

/**
 * Obrigatório na raiz do app native.
 *
 * Na web o componente de mesmo nome não faz nada, então o código do app fica
 * igual dos dois lados.
 */
export function BottomSheetProvider({ children }: { children?: ReactNode }) {
  const { gorhom, gestureHandler } = loadSheetModules();
  const { BottomSheetModalProvider } = gorhom;
  const { GestureHandlerRootView } = gestureHandler;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>{children}</BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}

export function BottomSheet({
  open,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  children,
  footer,
  snapPoints = DEFAULT_SNAP_POINTS,
  hideHandle,
  dismissible = true,
  style,
}: BottomSheetProps & NativeStyleProps) {
  const { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } = loadSheetModules().gorhom;
  const theme = useTheme();
  const { radii, shape } = useThemeConfig();
  const parts = useOverrides('BottomSheet');
  const ref = useRef<GorhomModal>(null);
  const [isOpen, setOpen] = useControllableState(open, defaultOpen, onOpenChange);

  const snapKey = JSON.stringify(snapPoints);
  const points = useMemo(() => JSON.parse(snapKey) as SnapPoint[], [snapKey]);

  const presented = useRef(false);

  useEffect(() => {
    const action = sheetAction(isOpen, presented.current);
    if (!action) return;
    presented.current = isOpen;
    if (action === 'present') ref.current?.present();
    else ref.current?.dismiss();
  }, [isOpen]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        opacity={1}
        style={[props.style, { backgroundColor: theme.overlay }]}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior={dismissible ? 'close' : 'none'}
      />
    ),
    [BottomSheetBackdrop, dismissible, theme.overlay]
  );

  return (
    <BottomSheetModal
      ref={ref}
      snapPoints={points}
      enableDynamicSizing={false}
      enablePanDownToClose={dismissible}
      handleComponent={hideHandle ? null : undefined}
      backdropComponent={renderBackdrop}
      backgroundStyle={{
        backgroundColor: theme.background,
        borderTopLeftRadius: radii.radiusLg,
        borderTopRightRadius: radii.radiusLg,
      }}
      handleIndicatorStyle={{ backgroundColor: theme.borderColor }}
      onDismiss={() => {
        presented.current = false;
        setOpen(false);
      }}
    >
      <BottomSheetView style={[styles.content, parts.root, style]}>
        {title ? (
          <Typography variant="h6" style={parts.title}>
            {title}
          </Typography>
        ) : null}
        {description ? (
          <Typography variant="body2" intent="neutral" style={parts.description}>
            {description}
          </Typography>
        ) : null}

        <View style={[styles.body, parts.body]}>{children}</View>

        {footer ? (
          <View
            style={[
              styles.footer,
              { borderTopWidth: shape.borderWidth, borderTopColor: theme.borderColor },
              parts.footer,
            ]}
          >
            {footer}
          </View>
        ) : null}
      </BottomSheetView>
    </BottomSheetModal>
  );
}

/** O componente do Gorhom sem a nossa API, carregado só quando renderizado. */
export const RawBottomSheet = forwardRef<GorhomBottomSheet, ComponentProps<typeof GorhomBottomSheet>>(
  function RawBottomSheet(props, ref) {
    const { default: Gorhom } = loadSheetModules().gorhom;
    return <Gorhom {...props} ref={ref} />;
  }
);

const styles = StyleSheet.create({
  content: { flex: 1, gap: 12, paddingHorizontal: 20, paddingBottom: 20 },
  body: { flex: 1 },
  footer: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, paddingTop: 12 },
});
