# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).
Enquanto a versão for `0.x`, **um minor pode quebrar a API** — veja
"Versionamento" no README.

## [Não publicado]

### Adicionado

- **`createTheme({ components })`: estilo por componente e por parte, nas
  duas plataformas.** `{ Button: { root: { borderRadius: 999 }, label: {
  fontWeight: '500' } } }`. Na web vira CSS gerado sobre a classe da parte,
  com especificidade (0,2,0) e emitido depois do da biblioteca; no native
  cada componente aplica a sua parte lida do provider. O estilo é o
  subconjunto portável `ComponentStyle`, e uma cor `'$slot'` segue o
  claro/escuro. `cssApi[Componente].native` lista as partes que o native
  aplica; `Tooltip`, `Grid` e `DataTable` são só web.
- **`Button` com `startIcon` e `endIcon`**, nas duas plataformas. Com
  `loading`, o spinner entra no lugar do `startIcon`. `fullWidth` continua
  como está e passa a aparecer na documentação e nas stories.
- **Anatomia declarada.** `haquick/web` e `haquick/tokens` exportam `classes`
  (parte → classe, tipado) e `cssApi` (partes, atributos de estado e partes
  aplicadas no native). Um teste exige que o manifesto e as folhas de estilo
  coincidam nos dois sentidos.
  Partes que só tinham estilo inline ganharam classe: `haquick-stack`,
  `haquick-spacer`, `haquick-radio-group`, `haquick-input`,
  `haquick-card-title`, `haquick-stat`, `haquick-li-body`, `haquick-ph-body`,
  as partes do `Message`, do `ToolCall` e do `Composer`, entre outras.
- **Escape hatch por plataforma na raiz de todo componente:** `className` e
  `style` na web, `style` (`StyleProp`) no React Native. Tipos
  `WebStyleProps`, `NativeStyleProps` e `NativeTextStyleProps`.
- `Input` aceita `id` (`nativeID` no native) e `Label` aceita `htmlFor`, para
  associar rótulo e campo.
- `Input` com `maxLength`, `returnKeyType`, `onSubmitEditing`,
  `submitBehavior` e `ref` (`InputHandle`: `focus`, `blur`, `clear`). Na web,
  `returnKeyType` vira `enterKeyHint`.
- `Card` com `onPress` e `disabled`: o card inteiro vira botão.
- `Badge` com `size` (`sm | md`) e `Avatar` com `xs` e `xl`.
- `BottomSheet` com `scrollable`; no native o footer fica preso à base.
- `useTheme()` e `themeColor` tipam as cores das intenções, inclusive as de
  `CustomIntents`. Novos tipos `ThemeColors`, `ThemeColorKey`,
  `IntentColorKey` e `IntentSlot`.
- Site: páginas de Página, Chat, Templates, Cores no código, escala de
  espaçamento e uma referência de props gerada dos tipos.

### Corrigido

- **No React Native, os peers da `BottomSheet` voltam a ser opcionais de fato.**
  São carregados quando `BottomSheet`, `BottomSheetProvider` ou
  `RawBottomSheet` renderizam; sem eles, o erro diz o que instalar.
- `fill` no native também encolhe: dois `Button fullWidth` lado a lado não
  estouram mais a linha.
- `getContrastText` escolhe pelo contraste do WCAG, e não pela luminosidade
  HSL. Cores claras e saturadas (`#00FF88`, `#FF9800`) passam a ter texto
  escuro; algumas cores de app podem mudar de texto.
- `action` do `EmptyState` fica centralizada no native.
- Seta de voltar do `PageHeader` no native é desenhada e alinhada ao título.
- O fundo atrás de `Dialog` e `BottomSheet` escurece mais no modo escuro, nas
  duas plataformas. A cor é o novo `surfaces.overlay`.
- **No React Native, `createTheme({ shape, shadows })` passa a ter efeito.**
  Raios, espessuras e a escala de sombras saem do provider, não mais do
  módulo. A limitação registrada na 0.1.0 deixa de existir.
- `Link` com `href` e sem `onPress` no native abre a URL no navegador do
  sistema; antes não fazia nada.
- `Chip` com `onPress` na web entra na ordem de tabulação e responde a Enter e
  espaço; o botão de remover não dispara mais o `onPress` do chip.
- `Button` no native aceita `children` que não seja texto sem envolvê-lo em
  `Text`.
- Polegar do `Switch` no native usava uma cor de sombra inválida
  (`$shadowColor`); agora usa a do tema, com o fator de opacidade do scheme.
- Documentação: o `Button` prometia `startIcon`/`endIcon` sem tê-los; o
  Accordion mencionava um `AccordionSingle` inexistente e passava `first`
  à mão, que a `<Accordion>` já preenche.

### Alterado

- `XStack`/`YStack` escrevem `haquick-stack` com `data-direction`; o `display:
  flex` e a direção vêm do CSS, não mais de estilo inline.

## [0.1.1] — 2026-09-05

- **Nova paleta padrão.** Uma cor de marca (índigo `#3B5BDB`), secondary em
  teal, semânticas no tom 700 no claro e tons claros no escuro, neutros
  ardósia e fundos `#FBFBFD` / `#0F1117`. No escuro, hover e press das
  intenções sobem em vez de descer, e as superfícies `soft` ficam mais legíveis
  (tom 800 em vez de 900).
- `ListItem`, `AccordionItem` e `ToolCall` não cortam mais o conteúdo à
  direita.
- `Badge` alinha ao centro numa linha, nas duas plataformas.
- Storybook: código de exemplo sem o layout de apresentação; uma story por
  variante.

## [0.1.0] — 2026-09-05

O que existe:

**Componentes.** 63 na web e 57 no React Native, com as mesmas props. As
diferenças são declaradas e testadas em `src/api-parity.test.ts`:

- só na web: `Grid`, `DataTable`, `Tooltip`, `DialogTrigger`, `DialogClose`,
  `BottomSheetTrigger`, `BottomSheetClose`;
- só no native: `RawBottomSheet`.

**Tema em dois eixos.** `themes` leva temas nomeados e `theme` diz qual está em
vigor; `mode` continua sendo claro/escuro/sistema. Na web isso vira
`data-theme` e `data-scheme` no `<html>`, com todos os temas já no CSS — trocar
qualquer um dos dois é trocar um atributo, sem re-render.

**Customização.** `createTheme` recebe `colors`, `palette`, `shape`, `shadows`
e `schemes` (o que difere entre claro e escuro, incluindo cores por scheme).
Intenções criadas pelo app ganham CSS igual às embutidas.

**Sem passo de build.** Vite e Metro padrão, nenhum plugin. `haquick/web` sai
com `"use client"` e o CSS publicado já traz o tema padrão, então App Router e
SSR funcionam sem flash.

### Limitações conhecidas

- **iOS nunca foi executado** — o desenvolvimento acontece em Windows. O
  `BottomSheet` foi verificado em Android físico (POCO X3, Expo Go, SDK 57).
- **No native, a prop `themes` muda cores e superfícies, mas não raios nem
  sombras.** Os componentes leem esses valores do módulo, inclusive dentro de
  `StyleSheet.create` no topo do arquivo, antes de existir Context.
- **Sem teste de regressão visual.** A suíte cobre o CSS gerado, a paridade de
  API e a montagem dos componentes web — não a aparência.
