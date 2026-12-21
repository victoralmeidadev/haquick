// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import * as web from './index';
import { classes, cssApi, type CssApiComponent } from './classes';

// `classes` é a API de CSS: o que a documentação promete que dá para
// customizar. Uma classe documentada que não existe é promessa vazia; uma
// classe no CSS fora da lista é customização por acidente, que some num
// refactor sem ninguém perceber. Os dois sentidos são conferidos aqui.

afterEach(cleanup);

const HERE = join(import.meta.dirname, '.');

function cssClasses(): Set<string> {
  const source = ['components.css', 'parts.css']
    .map((file) => readFileSync(join(HERE, file), 'utf8'))
    .join('\n');
  return new Set([...source.matchAll(/\.(haquick-[a-z0-9-]+)/g)].map((m) => m[1]));
}

function declared(): Set<string> {
  return new Set(Object.values(cssApi).flatMap((entry) => Object.values(entry.parts)));
}

describe('manifesto de classes', () => {
  it('toda classe declarada existe no CSS', () => {
    const inCss = cssClasses();
    const missing = [...declared()].filter((c) => !inCss.has(c)).sort();
    expect(missing, `declaradas sem regra CSS: ${missing.join(', ')}`).toEqual([]);
  });

  it('toda classe do CSS está declarada', () => {
    const known = declared();
    const undeclared = [...cssClasses()].filter((c) => !known.has(c)).sort();
    expect(undeclared, `no CSS sem declaração: ${undeclared.join(', ')}`).toEqual([]);
  });

  it('todo componente tem a parte root', () => {
    for (const [name, entry] of Object.entries(cssApi)) {
      expect(entry.parts.root, `${name} sem root`).toMatch(/^haquick-/);
    }
  });

  it('classes é a projeção das partes', () => {
    expect(classes.Button.root).toBe('haquick-btn');
    expect(Object.keys(classes).sort()).toEqual(Object.keys(cssApi).sort());
  });
});

// Um caso por componente do manifesto, montado de um jeito em que a raiz
// aparece no DOM — os de sobreposição precisam estar abertos.
const ROOTS: Record<CssApiComponent, React.ReactElement> = {
  Button: <web.Button>ok</web.Button>,
  IconButton: <web.IconButton label="x">x</web.IconButton>,
  Link: <web.Link href="/x">x</web.Link>,
  Typography: <web.Typography>x</web.Typography>,
  Input: <web.Input />,
  Label: <web.Label>x</web.Label>,
  HelperText: <web.HelperText>x</web.HelperText>,
  Checkbox: <web.Checkbox label="x" />,
  Radio: <web.Radio value="a" label="a" />,
  RadioGroup: <web.RadioGroup />,
  Switch: <web.Switch label="x" />,
  Spinner: <web.Spinner />,
  Progress: <web.Progress value={10} />,
  Skeleton: <web.Skeleton />,
  Badge: <web.Badge>x</web.Badge>,
  Chip: <web.Chip>x</web.Chip>,
  Avatar: <web.Avatar initials="A" />,
  Divider: <web.Divider />,
  Spacer: <web.Spacer />,
  Stack: <web.XStack>x</web.XStack>,
  Screen: <web.Screen>x</web.Screen>,
  Card: <web.Card>x</web.Card>,
  Alert: <web.Alert>x</web.Alert>,
  EmptyState: <web.EmptyState title="x" />,
  List: <web.List />,
  ListItem: <web.ListItem title="x" />,
  Timeline: <web.Timeline />,
  TimelineItem: <web.TimelineItem title="x" />,
  PageHeader: <web.PageHeader title="x" />,
  StatCard: <web.StatCard label="x" value="1" />,
  Accordion: <web.Accordion />,
  AccordionItem: <web.AccordionItem title="x" />,
  Fade: <web.Fade>x</web.Fade>,
  Collapse: <web.Collapse>x</web.Collapse>,
  Tooltip: (
    <web.Tooltip label="dica">
      <button type="button">x</button>
    </web.Tooltip>
  ),
  Dialog: <web.Dialog open title="x" />,
  BottomSheet: <web.BottomSheet open />,
  Grid: <web.Grid container />,
  DataTable: <web.DataTable data={[]} columns={[]} />,
  Message: <web.Message role="user">x</web.Message>,
  MessageList: <web.MessageList />,
  Suggestions: <web.Suggestions items={['a']} />,
  TypingIndicator: <web.TypingIndicator />,
  ToolCall: <web.ToolCall name="x" />,
  Composer: <web.Composer />,
};

describe('a raiz documentada chega ao DOM', () => {
  for (const [name, element] of Object.entries(ROOTS) as [CssApiComponent, React.ReactElement][]) {
    // O Tooltip só monta o conteúdo ao abrir, o que exige hover — fica fora.
    if (name === 'Tooltip') continue;
    it(name, () => {
      render(element);
      expect(document.querySelector(`.${cssApi[name].parts.root}`)).toBeTruthy();
    });
  }

  it('cobre todo componente do manifesto', () => {
    expect(Object.keys(ROOTS).sort()).toEqual(Object.keys(cssApi).sort());
  });
});

describe('escape hatch', () => {
  it('className entra depois da classe da biblioteca', () => {
    render(<web.Button className="cta">x</web.Button>);
    expect(document.querySelector('button')?.className).toBe('haquick-btn cta');
  });

  it('style vence o que o componente calcula', () => {
    render(<web.Card width={100} style={{ width: 200 }}>x</web.Card>);
    expect((document.querySelector('.haquick-card') as HTMLElement).style.width).toBe('200px');
  });

  it('vale em componentes de portal', () => {
    render(<web.Dialog open title="x" className="wide" style={{ maxWidth: 900 }} />);
    const dialog = document.querySelector('.haquick-dialog') as HTMLElement;
    expect(dialog.className).toContain('wide');
    expect(dialog.style.maxWidth).toBe('900px');
  });
});

describe('overrides do tema na web', () => {
  it('o provider injeta o CSS dos componentes depois do da biblioteca', () => {
    const themes = {
      default: web.createTheme({
        components: { Button: { root: { borderRadius: 999 }, label: { fontWeight: '500' } } },
      }),
    };
    render(
      <web.ThemeProvider themes={themes}>
        <web.Button>x</web.Button>
      </web.ThemeProvider>
    );
    const injected = document.querySelector('style[data-haquick-theme-app]');
    expect(injected?.textContent).toContain('.haquick-btn.haquick-btn {');
    expect(injected?.textContent).toContain('border-radius: 999px;');
    expect(injected?.textContent).toContain('.haquick-btn-label.haquick-btn-label {');
    // Último do <head>: vence a regra base da biblioteca por ordem.
    expect(document.head.lastElementChild).toBe(injected);
  });
});
