import type * as GorhomModule from '@gorhom/bottom-sheet';
import type * as GestureHandlerModule from 'react-native-gesture-handler';

declare const require: (id: string) => unknown;

type SheetModules = {
  gorhom: typeof GorhomModule;
  gestureHandler: typeof GestureHandlerModule;
};

let cached: SheetModules | null = null;

/**
 * Carrega os peers opcionais da BottomSheet só quando ela é usada.
 *
 * Um `import` no topo tornaria os peers obrigatórios para qualquer
 * `import { Button } from 'haquick/native'`. O `require` precisa ficar
 * textualmente dentro do `try`, com o nome literal: é assim que o Metro
 * reconhece uma dependência opcional e não quebra o bundle quando ela falta.
 */
export function loadSheetModules(): SheetModules {
  if (cached) return cached;
  try {
    cached = {
      gorhom: require('@gorhom/bottom-sheet') as typeof GorhomModule,
      gestureHandler: require('react-native-gesture-handler') as typeof GestureHandlerModule,
    };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(
      'haquick: BottomSheet e BottomSheetProvider precisam de @gorhom/bottom-sheet, ' +
        'react-native-gesture-handler, react-native-reanimated e react-native-worklets. ' +
        'Instale com: npx expo install @gorhom/bottom-sheet react-native-gesture-handler ' +
        `react-native-reanimated react-native-worklets. Erro original: ${detail}`
    );
  }
  return cached;
}
