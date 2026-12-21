/**
 * A anatomia de cada componente: as partes que ele tem, a classe que cada
 * parte escreve no DOM da web e os atributos pelos quais ele expõe estado.
 *
 * É o contrato de customização — o mesmo papel da tabela "CSS" de cada
 * componente nas docs do MUI. Serve a três consumidores: o CSS do app (pelas
 * classes), `createTheme({ components })` (pelos nomes das partes, nas duas
 * plataformas) e o site (que renderiza a tabela daqui). Tudo o que está aqui
 * é estável dentro de um minor; o que não está é detalhe de implementação.
 *
 * Fica em `core/` porque `tokens/css.ts` precisa das classes para gerar o
 * CSS dos overrides, e `tokens` não pode importar de `web/` (puxaria o CSS).
 *
 * `web/classes.test.tsx` exige que este mapa e as folhas de estilo coincidam
 * nos dois sentidos: classe declarada aqui precisa existir no CSS, e classe
 * `haquick-*` no CSS precisa estar declarada aqui.
 */

export type CssApiEntry = {
  /** Nome da parte → classe. `root` é sempre a raiz, onde `className` e `style` entram. */
  parts: Record<string, string>;
  /** Seletor → o que ele significa. Atributos `data-*` e pseudo-classes. */
  states?: Record<string, string>;
  /**
   * Partes que a implementação native também aplica, além de `root` (que
   * vale sempre). `false` marca componente exclusivo da web. Uma parte fora
   * desta lista só tem efeito na web.
   */
  native?: readonly string[] | false;
};

const INTENT = '[data-intent]';
const INTENT_DESC = 'Intenção de cor: primary, secondary, success, warning, error, info, neutral ou as suas.';
const VARIANT = '[data-variant]';
const SIZE = '[data-size]';

export const cssApi = {
  Button: {
    parts: {
      root: 'haquick-btn',
      icon: 'haquick-btn-icon',
      label: 'haquick-btn-label',
      spinner: 'haquick-spin',
    },
    native: ['icon', 'label'],
    states: {
      [VARIANT]: 'solid, soft, outline ou ghost.',
      [INTENT]: INTENT_DESC,
      [SIZE]: 'sm, md ou lg.',
      '[data-full="true"]': 'fullWidth.',
      '[aria-busy="true"]': 'loading.',
      ':disabled': 'disabled ou loading.',
      '.haquick-btn-icon[data-side]': 'start ou end.',
    },
  },
  IconButton: {
    parts: { root: 'haquick-ib' },
    states: {
      [VARIANT]: 'solid, soft, outline ou ghost.',
      [INTENT]: INTENT_DESC,
      '[data-rounded="true"]': 'rounded: cantos arredondados em vez de círculo.',
      ':disabled': 'disabled.',
    },
  },
  Link: {
    parts: { root: 'haquick-link' },
    states: {
      [INTENT]: INTENT_DESC,
      '[data-underline]': 'always, hover ou none.',
      '[data-disabled="true"]': 'disabled.',
    },
  },
  Typography: {
    parts: { root: 'haquick-txt' },
    states: { [INTENT]: 'Presente só quando `intent` foi informado.' },
  },
  Input: {
    parts: { root: 'haquick-field', input: 'haquick-input' },
    native: ['input'],
    states: {
      '[data-focused="true"]': 'Campo com foco e sem erro.',
      '[data-error="true"]': 'error.',
      '[data-disabled="true"]': 'disabled.',
      '[data-multiline="true"]': 'multiline: a raiz alinha ao topo.',
    },
  },
  Label: {
    parts: { root: 'haquick-label', required: 'haquick-label-req' },
    native: ['required'],
  },
  HelperText: {
    parts: { root: 'haquick-helper' },
    states: { '[data-error="true"]': 'error.' },
  },
  Checkbox: {
    parts: {
      root: 'haquick-cb-row',
      control: 'haquick-cb',
      mark: 'haquick-cb-mark',
      label: 'haquick-cb-label',
    },
    native: ['control', 'label'],
    states: {
      '[data-disabled="true"]': 'disabled, na raiz.',
      '.haquick-cb[data-state]': 'checked, unchecked ou indeterminate (do Radix).',
      '.haquick-cb[data-intent]': INTENT_DESC,
      '.haquick-cb[data-size]': 'sm, md ou lg.',
    },
  },
  Radio: {
    parts: { root: 'haquick-radio-row', control: 'haquick-radio', dot: 'haquick-radio-dot' },
    native: ['control', 'dot'],
    states: {
      '[data-disabled="true"]': 'disabled, na raiz.',
      '.haquick-radio[data-checked="true"]': 'Selecionado.',
      '.haquick-radio[data-intent]': INTENT_DESC,
    },
  },
  RadioGroup: {
    parts: { root: 'haquick-radio-group' },
    states: { '[data-direction]': 'row ou column.' },
  },
  Switch: {
    parts: { root: 'haquick-sw-row', track: 'haquick-sw', thumb: 'haquick-sw-thumb' },
    native: ['track', 'thumb'],
    states: {
      '[data-disabled="true"]': 'disabled, na raiz.',
      '.haquick-sw[data-checked="true"]': 'Ligado.',
      '.haquick-sw[data-intent]': INTENT_DESC,
    },
  },
  Spinner: {
    parts: { root: 'haquick-spin' },
  },
  Progress: {
    parts: { root: 'haquick-track', bar: 'haquick-bar' },
    native: ['bar'],
    states: { '.haquick-bar[data-intent]': INTENT_DESC },
  },
  Skeleton: {
    parts: { root: 'haquick-skel' },
    states: { [VARIANT]: 'text, circular ou rectangular.' },
  },
  Badge: {
    parts: { root: 'haquick-badge' },
    states: { [INTENT]: INTENT_DESC, '[data-size]': 'sm ou md.' },
  },
  Chip: {
    parts: { root: 'haquick-chip', remove: 'haquick-chip-x' },
    states: {
      [VARIANT]: 'solid, soft, outline ou ghost.',
      [INTENT]: INTENT_DESC,
      [SIZE]: 'sm ou md.',
      '[data-pressable="true"]': 'Tem onPress.',
      '[data-disabled="true"]': 'disabled.',
    },
  },
  Avatar: {
    parts: { root: 'haquick-avatar' },
    states: { [INTENT]: 'Cor de fundo quando não há imagem.', '[data-size]': 'xs, sm, md, lg ou xl.' },
  },
  Divider: {
    parts: { root: 'haquick-divider' },
    states: { '[data-orientation]': 'horizontal ou vertical.' },
  },
  Spacer: {
    parts: { root: 'haquick-spacer' },
    states: { '[data-fill="true"]': 'fill.' },
  },
  Stack: {
    parts: { root: 'haquick-stack' },
    states: { '[data-direction]': 'row (XStack) ou column (YStack).' },
  },
  Screen: {
    parts: { root: 'haquick-screen', inner: 'haquick-screen-inner' },
    native: ['inner'],
  },
  Card: {
    parts: {
      root: 'haquick-card',
      header: 'haquick-card-head',
      title: 'haquick-card-title',
      content: 'haquick-card-content',
      footer: 'haquick-card-foot',
      media: 'haquick-card-media',
    },
    native: ['header', 'title', 'content', 'footer', 'media'],
    states: {
      '[data-raised]': 'Elevação de 1 a 5. Ausente em 0.',
      '[data-pressable="true"]': 'Com onPress.',
      '[data-disabled="true"]': 'Desabilitado.',
      '.haquick-card-foot[data-divided="true"]': 'CardFooter com divisória.',
    },
  },
  Alert: {
    parts: {
      root: 'haquick-alert',
      content: 'haquick-alert-content',
      title: 'haquick-alert-title',
      body: 'haquick-alert-body',
    },
    native: ['content', 'title', 'body'],
    states: {
      [VARIANT]: 'outline, soft ou solid.',
      [INTENT]: INTENT_DESC,
    },
  },
  EmptyState: {
    parts: { root: 'haquick-empty', glyph: 'haquick-glyph', body: 'haquick-empty-body' },
    native: ['glyph', 'body'],
    states: { '.haquick-glyph[data-intent]': INTENT_DESC },
  },
  List: {
    parts: { root: 'haquick-list' },
  },
  ListItem: {
    parts: { root: 'haquick-li', body: 'haquick-li-body' },
    native: ['body'],
    states: {
      '[data-first="true"]': 'Primeiro item: sem borda de cima.',
      '[data-pressable="true"]': 'Tem onPress; a raiz é um <button>.',
    },
  },
  Timeline: {
    parts: { root: 'haquick-tl' },
  },
  TimelineItem: {
    parts: {
      root: 'haquick-tl-item',
      column: 'haquick-tl-col',
      dot: 'haquick-dot',
      line: 'haquick-tl-line',
      body: 'haquick-tl-body',
    },
    native: ['column', 'dot', 'line', 'body'],
    states: {
      '.haquick-dot[data-variant]': 'filled ou outlined.',
      '.haquick-dot[data-intent]': INTENT_DESC,
    },
  },
  PageHeader: {
    parts: { root: 'haquick-ph', body: 'haquick-ph-body', actions: 'haquick-ph-actions' },
    native: ['body', 'actions'],
    states: { '[data-divided="true"]': 'divided.' },
  },
  StatCard: {
    parts: { root: 'haquick-stat', value: 'haquick-stat-value' },
    native: ['value'],
    states: { '.haquick-stat-value[data-intent]': INTENT_DESC },
  },
  Accordion: {
    parts: { root: 'haquick-acc' },
  },
  AccordionItem: {
    parts: {
      root: 'haquick-acc-item',
      header: 'haquick-acc-head',
      chevron: 'haquick-acc-chev',
      body: 'haquick-acc-body',
    },
    native: ['header', 'body'],
    states: {
      '[data-first="true"]': 'Primeiro item: sem borda de cima.',
      '[data-disabled="true"]': 'disabled.',
      '.haquick-acc-head[aria-expanded="true"]': 'Aberto.',
    },
  },
  Fade: {
    parts: { root: 'haquick-fade' },
  },
  Collapse: {
    parts: { root: 'haquick-collapse' },
  },
  Tooltip: {
    parts: { root: 'haquick-tip' },
    native: false,
    states: { '[data-side]': 'top, bottom, left ou right (do Radix).' },
  },
  Dialog: {
    parts: {
      root: 'haquick-dialog',
      overlay: 'haquick-overlay',
      title: 'haquick-dialog-title',
      description: 'haquick-dialog-desc',
      footer: 'haquick-dialog-footer',
    },
    native: ['overlay', 'title', 'description', 'footer'],
    states: { '[data-state]': 'open ou closed (do Radix).' },
  },
  BottomSheet: {
    parts: {
      root: 'haquick-sheet',
      overlay: 'haquick-overlay',
      handle: 'haquick-sheet-handle',
      title: 'haquick-dialog-title',
      description: 'haquick-dialog-desc',
      body: 'haquick-sheet-body',
      footer: 'haquick-dialog-footer',
    },
    native: ['title', 'description', 'body', 'footer'],
    states: { '[data-state]': 'open ou closed (do Radix).' },
  },
  Grid: {
    parts: { root: 'haquick-grid', item: 'haquick-gi' },
    native: false,
  },
  DataTable: {
    parts: {
      root: 'haquick-table-wrap',
      toolbar: 'haquick-table-toolbar',
      scroll: 'haquick-table-scroll',
      table: 'haquick-table',
      sortButton: 'haquick-table-sort',
      sortArrow: 'haquick-table-arrow',
      checkCell: 'haquick-table-check',
      emptyCell: 'haquick-table-empty',
      pager: 'haquick-table-pager',
      pagerButtons: 'haquick-table-pager-buttons',
      pageButton: 'haquick-table-page',
    },
    native: false,
    states: {
      [SIZE]: 'sm ou md, na raiz.',
      '.haquick-table-scroll[data-sticky="true"]': 'stickyHeader.',
      'tbody tr[data-selected="true"]': 'Linha selecionada.',
      'tbody tr[data-clickable="true"]': 'Tem onRowPress.',
      '.haquick-table-arrow[data-dir]': 'asc, desc ou none.',
    },
  },
  Message: {
    parts: {
      root: 'haquick-msg-row',
      system: 'haquick-msg-system',
      column: 'haquick-msg-col',
      meta: 'haquick-msg-meta',
      bubble: 'haquick-bubble',
      cursor: 'haquick-cursor',
      actions: 'haquick-msg-actions',
    },
    native: ['system', 'column', 'meta', 'bubble', 'actions'],
    states: {
      '[data-role]': 'user, assistant ou system, na raiz; user ou assistant na bolha.',
      '.haquick-msg-system': 'Mensagem system: a raiz leva as duas classes e não tem bolha.',
    },
  },
  MessageList: {
    parts: { root: 'haquick-msg-list' },
  },
  Suggestions: {
    parts: { root: 'haquick-suggestions' },
  },
  TypingIndicator: {
    parts: { root: 'haquick-typing', dot: 'haquick-typing-dot' },
    native: ['dot'],
  },
  ToolCall: {
    parts: {
      root: 'haquick-tool',
      header: 'haquick-tool-head',
      name: 'haquick-mono',
      body: 'haquick-tool-body',
      section: 'haquick-tool-section',
      block: 'haquick-tool-block',
    },
    native: ['header', 'name', 'body', 'section', 'block'],
    states: {
      '[data-status]': 'running, success ou error.',
      '.haquick-tool-head[data-pressable="true"]': 'Tem args ou result para expandir.',
      '.haquick-tool-head[aria-expanded="true"]': 'Expandido.',
    },
  },
  Composer: {
    parts: {
      root: 'haquick-composer',
      row: 'haquick-composer-row',
      field: 'haquick-composer-field',
    },
    native: ['row', 'field'],
    states: { '[data-busy="true"]': 'busy: o botão de enviar vira parar.' },
  },
} as const satisfies Record<string, CssApiEntry>;

export type CssApiComponent = keyof typeof cssApi;

/** Só as classes, por componente e parte: `classes.Button.root === 'haquick-btn'`. */
export const classes = Object.fromEntries(
  Object.entries(cssApi).map(([name, entry]) => [name, entry.parts])
) as { [K in CssApiComponent]: (typeof cssApi)[K]['parts'] };
