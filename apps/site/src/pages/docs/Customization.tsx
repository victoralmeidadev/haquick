import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  Chip,
  Typography,
  XStack,
  YStack,
  cssApi,
  useThemeControl,
  type CssApiComponent,
  type CssApiEntry,
} from 'haquick/web';
import { CodeBlock } from '../../components/CodeBlock';
import { Section } from '../../components/Section';

const SLOTS: [string, string][] = [
  ['main', 'A cor da intenção. Único slot obrigatório.'],
  ['light', 'Tom claro. Usado como texto sobre superfície tingida no tema escuro.'],
  ['dark', 'Tom escuro. Usado como texto sobre superfície tingida no tema claro.'],
  ['contrastText', 'Texto sobre o fundo sólido. Derivado da luminosidade de main.'],
  ['hover', 'Fundo no hover. Derivado do shade 600.'],
  ['press', 'Fundo no press. Derivado do shade 700.'],
];

const RADII: [string, string, string][] = [
  ['--haquick-radiusXs', '0.5×', 'Checkbox, Skeleton de texto'],
  ['--haquick-radiusSm', '0.75×', 'Button pequeno, Tooltip'],
  ['--haquick-radiusMd', '1×', 'Button, Input, List, Alert'],
  ['--haquick-radiusLg', '1.5×', 'Card'],
  ['--haquick-radiusXl', '2×', '—'],
  ['--haquick-radiusFull', '—', 'Avatar, Badge, Chip, Switch, Progress'],
];

export function ThemeSection() {
  return (
    <Section
      title="Tema"
      subtitle="createTheme recebe um objeto com seis eixos: cores, paleta, schemes, geometria, sombras e components. Todos são opcionais."
    >
      <CodeBlock>{`import { createTheme, ThemeProvider } from 'haquick/web';

const theme = createTheme({
  colors: {
    secondary: '#7C3AED',              // um hex deriva os demais slots
    primary: {                         // ou informe slot a slot
      main: '#DB2777',
      hover: '#BE185D',
      press: '#9D174D',
      contrastText: '#FFFFFF',
    },
  },
  palette: { hoverShade: 400 },        // muda a derivação de todas as intenções
  schemes: {                           // o que difere entre claro e escuro
    light: { surfaces: { background: '#FFF7FB' } },
    dark: {
      colors: { primary: '#F472B6' },  // a mesma intenção, outra cor no escuro
      surfaces: { background: '#180A12' },
    },
  },
  shape: { borderRadius: 2 },
  shadows: { intensity: 0 },           // 0 desliga todas as sombras
  components: {                        // estilo por componente e parte
    Button: { root: { borderRadius: 999 } },
  },
});

export function App() {
  return (
    <ThemeProvider themes={{ default: theme }} defaultMode="system">
      {/* ... */}
    </ThemeProvider>
  );
}`}</CodeBlock>

      <Typography variant="body2" intent="neutral">
        colors vale nos dois schemes. schemes.light e schemes.dark sobrescrevem apenas o que
        precisa diferir, e a substituição é por intenção inteira: informar primary só no escuro
        traz hover, press e contrastText derivados dessa cor.
      </Typography>

      <Typography variant="body2" intent="neutral">
        Dentro de uma intenção, as chaves light e dark são tons da mesma cor, não schemes. O eixo
        claro/escuro está sempre em schemes.
      </Typography>

      <Typography variant="body2" intent="neutral">
        Os seis eixos valem nas duas plataformas: na web viram custom properties e CSS gerado, no
        React Native os componentes leem cores, geometria, sombras e overrides do provider.
      </Typography>
    </Section>
  );
}

const COMPONENT_NAMES = Object.keys(cssApi) as CssApiComponent[];

function CssApiTable({ name }: { name: CssApiComponent }) {
  const entry: CssApiEntry = cssApi[name];
  const states = Object.entries(entry.states ?? {});
  const nativeParts: readonly string[] | false = entry.native ?? [];

  return (
    <Card raised={1} gap={3}>
      <XStack gap={2} align="center" wrap>
        <Typography variant="subtitle1">{name}</Typography>
        {nativeParts === false ? (
          <Chip size="sm" intent="neutral" variant="soft">
            só web
          </Chip>
        ) : null}
      </XStack>

      <table className="api-table">
        <thead>
          <tr>
            <th>Parte</th>
            <th>Classe (web)</th>
            <th>Native</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(entry.parts).map(([part, className]) => (
            <tr key={part}>
              <td>{part}</td>
              <td>
                <code>.{className}</code>
              </td>
              <td>{nativeParts !== false && (part === 'root' || nativeParts.includes(part)) ? '✓' : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {states.length > 0 ? (
        <table className="api-table">
          <thead>
            <tr>
              <th>Seletor (web)</th>
              <th>Quando</th>
            </tr>
          </thead>
          <tbody>
            {states.map(([selector, text]) => (
              <tr key={selector}>
                <td>
                  <code>{selector}</code>
                </td>
                <td>{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </Card>
  );
}

export function ComponentApiSection() {
  const [selected, setSelected] = useState<CssApiComponent>('Button');

  return (
    <Section
      title="Por componente"
      subtitle="Quatro camadas, da mais ampla para a mais pontual. Cada componente tem partes com nome — root é sempre a raiz — e é por esse nome que as camadas 2 e 3 o alcançam."
    >
      <YStack gap={6}>
        <YStack gap={3}>
          <Typography variant="h6">1. Tema: cores, geometria e sombras</Typography>
          <Typography variant="body2" intent="neutral">
            createTheme muda todos os componentes de uma vez, nas duas plataformas — veja as
            seções acima. É a camada certa para tudo o que é decisão de sistema.
          </Typography>
        </YStack>

        <YStack gap={3}>
          <Typography variant="h6">2. Tema: um tipo de componente (web e native)</Typography>
          <Typography variant="body2" intent="neutral">
            components, no createTheme, recebe estilo por componente e por parte. Na web vira
            CSS gerado sobre a classe da parte, emitido depois do da biblioteca; no React
            Native cada componente lê a sua parte do provider. O mesmo objeto vale nos dois.
          </Typography>

          <CodeBlock>{`const theme = createTheme({
  components: {
    Button: {
      root: { borderRadius: 999, paddingHorizontal: 20 },
      label: { fontWeight: '500', letterSpacing: 0.3 },
    },
    Card: { root: { borderRadius: 4 } },
    Alert: { root: { backgroundColor: '$primarySoft', borderColor: '$primary' } },
  },
});`}</CodeBlock>

          <Typography variant="body2" intent="neutral">
            O estilo é o subconjunto que web e React Native leem igual: cores, borda, raio,
            espaçamento, dimensões, flex e tipografia. Números são px. Uma cor prefixada com $ é
            um slot do tema ($primarySoft, $borderColor…): na web vira var(--haquick-…), no
            native é resolvida no scheme em vigor — assim o override segue o claro/escuro sem ser
            declarado duas vezes.
          </Typography>

          <Alert intent="info" variant="soft" title="Esta página usa isso">
            O tema natal, em Temas nomeados, deixa o Button em pílula, o Card com canto reto e o
            Badge quadrado com a cor secundária. Alterne o tema e veja.
          </Alert>

          <Typography variant="body2" intent="neutral">
            Na web o override tem especificidade (0,2,0): vence a regra base e as de variante e
            tamanho, e perde de propósito para as de interação — um backgroundColor no root do
            Button não apaga o hover. Partes que só têm efeito na web estão marcadas na tabela.
          </Typography>
        </YStack>

        <YStack gap={3}>
          <Typography variant="h6">3. CSS do app: classes documentadas (web)</Typography>
          <Typography variant="body2" intent="neutral">
            Cada componente escreve classes estáveis no DOM, com o prefixo haquick-, e expõe
            estado e variante em atributos data-*. Um seletor no CSS do app muda todos os
            componentes daquele tipo. A tabela abaixo é gerada do mesmo objeto que a suíte de
            testes confere contra a folha de estilo: classe que aparece aqui existe, e classe
            que existe aparece aqui.
          </Typography>

          <CodeBlock>{`/* app.css — só os Alert de erro ganham fundo mais forte */
.haquick-alert[data-intent='error'][data-variant='soft'] { --bg: #FEE2E2; }

/* o sm continua um pouco menor que o resto */
.haquick-btn[data-size='sm'] { padding-inline: 14px; }`}</CodeBlock>

          <CodeBlock>{`import { classes } from 'haquick/web';

const css = \`.\${classes.Button.root}[data-variant='ghost'] { font-weight: 500; }\`;
// classes.Button.root === 'haquick-btn'`}</CodeBlock>

          <XStack gap={2} wrap>
            {COMPONENT_NAMES.map((name) => (
              <Chip
                key={name}
                size="sm"
                intent="primary"
                variant={name === selected ? 'solid' : 'outline'}
                onPress={() => setSelected(name)}
              >
                {name}
              </Chip>
            ))}
          </XStack>

          <CssApiTable name={selected} />

          <Typography variant="body2" intent="neutral">
            Os templates (AuthTemplate, ListTemplate…) não têm classe própria: são composições
            de Screen, Stack, Card e PageHeader, e é neles que a customização entra.
          </Typography>
        </YStack>

        <YStack gap={3}>
          <Typography variant="h6">4. Uma instância: className e style</Typography>
          <Typography variant="body2" intent="neutral">
            Todo componente aceita na raiz um escape hatch específico da plataforma. Na web,
            className (adicionada depois da classe da biblioteca) e style (inline, vence o que o
            componente calcula). No React Native, style com StyleProp, que entra por último no
            array de estilo da raiz. Typography, Label e HelperText recebem TextStyle; os demais,
            ViewStyle.
          </Typography>

          <CodeBlock>{`// web
<Button className="cta" style={{ minWidth: 200 }}>Assinar</Button>
<Card className="hero-card">…</Card>

// native
<Button style={{ minWidth: 200 }}>Assinar</Button>
<Card style={{ borderRadius: 0 }}>…</Card>`}</CodeBlock>

          <Alert intent="info" variant="soft" title="Por que não é a mesma prop">
            Um style compartilhado precisaria ser a interseção do CSSProperties da web com o
            ViewStyle do React Native — pequeno demais para servir. Código de app que usa className
            é código web, e o typecheck avisa se ele for parar no entry point native. Quando o
            mesmo ajuste precisa valer nos dois lados, ele é a camada 2.
          </Alert>

          <Typography variant="body2" intent="neutral">
            Receitas para os ajustes pontuais mais comuns, sem envolver nada num Stack extra:
          </Typography>

          <CodeBlock>{`// margem pontual fora de um stack
<Button style={{ marginTop: 24 }}>Continuar</Button>

// dividir a linha: fill encolhe e cresce, fullWidth ocupa a coluna
<XStack gap={2}>
  <YStack fill><Button fullWidth>Editar</Button></YStack>
  <YStack fill><Button fullWidth>Exportar</Button></YStack>
</XStack>

// tamanho fora da escala tipográfica
<Typography variant="h1" style={{ fontSize: 64, lineHeight: 72 }}>3 × 1</Typography>

// altura mínima
<Card style={{ minHeight: 160 }}>…</Card>`}</CodeBlock>
        </YStack>
      </YStack>
    </Section>
  );
}

export function NamedThemesSection() {
  const { theme, themes, setTheme } = useThemeControl();

  return (
    <Section
      title="Temas nomeados"
      subtitle="themes recebe um mapa de temas e theme define qual está em vigor. É um eixo independente do claro/escuro: cada tema tem as duas versões."
    >
      <YStack gap={4}>
        <XStack gap={2} wrap align="center">
          {themes.map((key) => (
            <Button
              key={key}
              size="sm"
              variant={theme === key ? 'solid' : 'outline'}
              intent="neutral"
              onPress={() => setTheme(key)}
            >
              {key}
            </Button>
          ))}
          <Typography variant="caption" intent="neutral">
            alterna o tema desta página
          </Typography>
        </XStack>

        <CodeBlock>{`const themes = {
  default: createTheme(),
  natal: createTheme({
    colors: { primary: '#C8102E', secondary: '#046A38' },
    schemes: {
      light: { surfaces: { background: '#FFF8F5' } },
      dark: {
        colors: { primary: '#F2617A' },
        surfaces: { background: '#120A0A', shadowColor: '#FFD9A8' },
      },
    },
  }),
};

<ThemeProvider themes={themes} defaultTheme="default" defaultMode="system">`}</CodeBlock>

        <CodeBlock>{`import { useThemeControl } from 'haquick/web';

function ThemePicker() {
  const { theme, themes, setTheme } = useThemeControl();

  return themes.map((key) => (
    <Button key={key} onPress={() => setTheme(key)}>{key}</Button>
  ));
}`}</CodeBlock>

        <Typography variant="body2" intent="neutral">
          useThemeMode devolve apenas o eixo claro/escuro; useThemeControl devolve os dois.
        </Typography>

        <Alert intent="info" variant="soft" title="Escopar um tema a uma subárvore">
          Aplique os dois atributos em qualquer elemento e o tema vale dali para baixo:
          &lt;section data-theme=&quot;natal&quot; data-scheme=&quot;dark&quot;&gt;. Disponível
          apenas na web.
        </Alert>
      </YStack>
    </Section>
  );
}

export function PaletteSection() {
  return (
    <Section
      title="Paleta"
      subtitle="Cada intenção tem seis slots. Informar main é suficiente: os outros cinco são derivados de uma escala de shades 50–900."
    >
      <Card raised={1} gap={2}>
        {SLOTS.map(([slot, text]) => (
          <XStack key={slot} gap={3} align="baseline" wrap>
            <Chip size="sm" intent="primary" variant="soft">
              {slot}
            </Chip>
            <Typography variant="body2" intent="neutral">
              {text}
            </Typography>
          </XStack>
        ))}
      </Card>

      <Typography variant="body2" intent="neutral">
        Informar um slot na mão sobrescreve apenas aquele; os demais continuam derivados.
        palette muda as regras de derivação para todas as intenções de uma vez.
      </Typography>
    </Section>
  );
}

export function IntentsSection() {
  return (
    <Section
      title="Intenções"
      subtitle="O conjunto de intenções é extensível: declare a nova no tipo e informe a cor no tema."
    >
      <CodeBlock>{`declare module 'haquick/tokens' {
  interface CustomIntents {
    brand: true;
  }
}

const theme = createTheme({
  colors: { brand: '#DB2777' },
});`}</CodeBlock>

      <Typography variant="body2" intent="neutral">
        A partir daí intent=&quot;brand&quot; type-checa e funciona em todo componente com o eixo
        intent — Button, IconButton, Chip, Badge, Alert, Avatar, Typography, Switch, Checkbox,
        Radio, Progress, Spinner e Link. Shades, contrastText, hover e press são derivados.
      </Typography>

      <Alert intent="info" variant="soft" title="Declare a augmentation no seu app">
        O tipo reflete as intenções do seu tema. Declarada dentro do pacote, valeria para todos os
        apps.
      </Alert>
    </Section>
  );
}

export function RuntimeThemesSection() {
  return (
    <Section
      title="Modo claro e escuro"
      subtitle="O ThemeProvider aceita light, dark e system."
    >
      <CodeBlock>{`import { useThemeMode } from 'haquick/web';

function ThemeToggle() {
  const { mode, resolvedMode, setMode, toggle } = useThemeMode();

  return <button onClick={toggle}>{resolvedMode === 'dark' ? '☀' : '☾'}</button>;
}`}</CodeBlock>

      <Typography variant="body2" intent="neutral">
        mode é o valor pedido e pode ser system; resolvedMode é o que está em vigor e nunca é.
        Com system, alterar a preferência do sistema operacional atualiza o tema imediatamente,
        nas duas plataformas.
      </Typography>

      <Typography variant="body2" intent="neutral">
        O provider aceita mode e defaultMode, então funciona controlado ou não controlado, e
        notifica mudanças por onModeChange.
      </Typography>
    </Section>
  );
}

export function BordersSection() {
  return (
    <Section
      title="Bordas"
      subtitle="Um raio base gera a escala inteira. Nenhum componente escreve raio ou espessura literal."
    >
      <CodeBlock>{`createTheme({
  shape: {
    borderRadius: 8,        // raio base — toda a escala deriva dele
    borderWidth: 1,         // Card, Input, List, Button outline
    controlBorderWidth: 2,  // Checkbox, Radio
  },
});`}</CodeBlock>

      <Card raised={1} gap={2}>
        {RADII.map(([token, mult, use]) => (
          <XStack key={token} gap={3} align="baseline" wrap>
            <Chip size="sm" intent="secondary" variant="soft">
              {token}
            </Chip>
            <Typography variant="body2">{mult}</Typography>
            <Typography variant="body2" intent="neutral">
              {use}
            </Typography>
          </XStack>
        ))}
      </Card>

      <Typography variant="body2" intent="neutral">
        Na web cada degrau é uma custom property e pode ser sobrescrito direto em CSS, sem passar
        pelo createTheme. No React Native o caminho é o createTheme: os componentes leem raios e
        espessuras do provider.
      </Typography>

      <CodeBlock>{`/* app.css */
:root {
  --haquick-radiusLg: 20px;   /* só o Card fica mais redondo */
}`}</CodeBlock>
    </Section>
  );
}

export function ShadowsSection() {
  return (
    <Section
      title="Sombras"
      subtitle="Escala de elevação de 0 a 5, usada pelo Card e pelo polegar do Switch."
    >
      <YStack gap={4}>
        <XStack gap={4} wrap>
          {([0, 1, 2, 3, 4, 5] as const).map((n) => (
            <Card key={n} raised={n} width={110}>
              <Typography variant="subtitle2">raised={n}</Typography>
            </Card>
          ))}
        </XStack>

        <CodeBlock>{`createTheme({
  shadows: {
    intensity: 1.5,                     // 0 desliga tudo, 1 é o padrão
  },
  schemes: {
    light: { surfaces: { shadowColor: '#0B0B0C' } },
    dark: { surfaces: { shadowColor: '#8AB4FF' } },   // no escuro a sombra é clara
  },
});`}</CodeBlock>
      </YStack>
    </Section>
  );
}


export function ThemeInCodeSection() {
  return (
    <Section
      title="Cores no código"
      subtitle="Para quando um valor do tema precisa ir para algo que não é componente da biblioteca: um ícone, um gráfico, a status bar."
    >
      <YStack gap={4}>
        <Typography variant="body2" intent="neutral">
          useTheme devolve o tema resolvido do scheme em vigor: as superfícies (background,
          color, borderColor, overlay…) e, para cada intenção, a cor e os slots derivados —
          primary, primaryHover, primaryPress, primarySoft, primarySoftText, primaryContrastText
          e assim por diante. Tudo tipado: theme.warning compila, theme.warnign não.
        </Typography>

        <CodeBlock>{`import { themeColor, useTheme } from 'haquick/native';

function Status({ intent }: { intent: 'success' | 'error' }) {
  const theme = useTheme();
  return (
    <>
      <Ionicons name="alert-circle" color={theme.warning} />
      {/* chave montada em runtime, ainda checada pelo tipo */}
      <Ionicons name="ellipse" color={themeColor(theme, \`\${intent}SoftText\`)} />
    </>
  );
}`}</CodeBlock>

        <Typography variant="body2" intent="neutral">
          useThemeControl lê e troca os dois eixos: o tema nomeado e o claro/escuro. Exige um
          ThemeProvider acima.
        </Typography>

        <CodeBlock>{`const { resolvedMode, toggle, theme, themes, setTheme } = useThemeControl();`}</CodeBlock>

        <Typography variant="body2" intent="neutral">
          Uma intenção nova (além de primary, secondary, success, warning, error, info e
          neutral) é declarada uma vez por augmentation. Depois disso ela vale em toda prop
          intent, em createTheme e nas chaves de useTheme.
        </Typography>

        <CodeBlock>{`// haquick.d.ts no app
import 'haquick/tokens';

declare module 'haquick/tokens' {
  interface CustomIntents {
    teamA: true;
  }
}

const theme = createTheme({ colors: { teamA: '#E11D48' } });

<Button intent="teamA">Time A</Button>
useTheme().teamAHover;`}</CodeBlock>
      </YStack>
    </Section>
  );
}
