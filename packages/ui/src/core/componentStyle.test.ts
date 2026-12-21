import { describe, expect, it } from 'vitest';
import { colorToCSS, resolveColors, toCSSDeclarations } from './componentStyle';

// O estilo portável é um só objeto lido por dois tradutores: um para CSS, um
// para o StyleSheet do native. Os dois precisam concordar sobre o que é cor,
// o que é px e o que é slot do tema.

describe('toCSSDeclarations', () => {
  it('escreve px em número e deixa os adimensionais', () => {
    expect(toCSSDeclarations({ borderRadius: 8, opacity: 0.5, flexGrow: 1, fontWeight: '600' })).toEqual([
      'border-radius: 8px;',
      'opacity: 0.5;',
      'flex-grow: 1;',
      'font-weight: 600;',
    ]);
  });

  it('traduz as chaves do React Native sem par direto em CSS', () => {
    expect(toCSSDeclarations({ paddingHorizontal: 12, marginVertical: 4 })).toEqual([
      'padding-inline: 12px;',
      'margin-block: 4px;',
    ]);
  });

  it('vira slot do tema em custom property e deixa cor literal', () => {
    expect(colorToCSS('$primarySoft')).toBe('var(--haquick-primarySoft)');
    expect(colorToCSS('#FEE2E2')).toBe('#FEE2E2');
    expect(toCSSDeclarations({ backgroundColor: '$error', color: 'white' })).toEqual([
      'background-color: var(--haquick-error);',
      'color: white;',
    ]);
  });

  it('aceita porcentagem como string', () => {
    expect(toCSSDeclarations({ width: '50%' })).toEqual(['width: 50%;']);
  });
});

describe('resolveColors', () => {
  const theme: Record<string, string> = { primarySoft: '#EEF', error: '#C00' };
  const lookup = (slot: string) => theme[slot];

  it('resolve só as chaves de cor e só quando são slot', () => {
    expect(
      resolveColors({ backgroundColor: '$primarySoft', color: '#123', borderColor: '$error', borderRadius: 4 }, lookup)
    ).toEqual({ backgroundColor: '#EEF', color: '#123', borderColor: '#C00', borderRadius: 4 });
  });

  it('deixa o slot como está quando o tema não o tem', () => {
    expect(resolveColors({ color: '$brand' }, lookup)).toEqual({ color: '$brand' });
  });

  it('não muda o objeto de entrada', () => {
    const input = { color: '$error' };
    resolveColors(input, lookup);
    expect(input).toEqual({ color: '$error' });
  });
});
