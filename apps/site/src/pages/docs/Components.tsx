import type { ReactNode } from 'react';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Divider,
  HelperText,
  IconButton,
  Input,
  Label,
  Link,
  List,
  ListItem,
  Progress,
  Radio,
  RadioGroup,
  Skeleton,
  Spacer,
  Spinner,
  Switch,
  Accordion,
  AccordionItem,
  BottomSheet,
  DataTable,
  Dialog,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Collapse,
  Fade,
  Grid,
  Timeline,
  TimelineItem,
  Tooltip,
  Typography,
  XStack,
  YStack,
  EmptyState,
  StatCard,
  PageHeader,
  Message,
  ToolCall,
} from 'haquick/web';
import { useState } from 'react';
import { SPACING } from 'haquick/tokens';
import type { ColumnDef } from 'haquick/web';
import { CodeBlock } from '../../components/CodeBlock';
import { Section } from '../../components/Section';

function Demo({
  id,
  name,
  description,
  code,
  children,
}: {
  id: string;
  name: string;
  description: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <YStack gap={2}>
        <Typography variant="h6">{name}</Typography>
        <Typography variant="body2" intent="neutral">
          {description}
        </Typography>
        <Card raised={1} gap={3}>
          <XStack gap={3} wrap align="center">
            {children}
          </XStack>
        </Card>
        <CodeBlock>{code}</CodeBlock>
      </YStack>
    </section>
  );
}

export function ActionSection() {
  return (
    <Section
      title="Ação"
      subtitle="Dois eixos se repetem: intent (a cor semântica) e variant (o preenchimento). São independentes — intent error com variant outline dá um botão de borda vermelha, não um botão vermelho."
    >
      <YStack gap={6}>
        <Demo
          id="button"
          name="Button"
          description="variant solid/soft/outline/ghost × intent × size, mais loading, startIcon/endIcon e fullWidth. Com loading o spinner entra no lugar do startIcon e o botão fica desabilitado."
          code={`<Button intent="primary">Confirmar</Button>
<Button variant="soft" intent="success">Aprovar</Button>
<Button variant="outline" intent="error">Excluir</Button>
<Button variant="ghost" intent="neutral">Cancelar</Button>
<Button loading>Salvando</Button>

<Button startIcon="+">Novo</Button>
<Button variant="outline" intent="neutral" endIcon="→">Próximo</Button>

<Button fullWidth>Entrar</Button>`}
        >
          <Button intent="primary">Confirmar</Button>
          <Button variant="soft" intent="success">
            Aprovar
          </Button>
          <Button variant="outline" intent="error">
            Excluir
          </Button>
          <Button variant="ghost" intent="neutral">
            Cancelar
          </Button>
          <Button loading>Salvando</Button>
          <Button startIcon="+">Novo</Button>
          <Button variant="outline" intent="neutral" endIcon="→">
            Próximo
          </Button>
          <YStack width="100%" gap={2}>
            <Button fullWidth>Entrar</Button>
            <Button fullWidth variant="outline" intent="neutral" startIcon="↓">
              Baixar relatório
            </Button>
          </YStack>
        </Demo>

        <Demo
          id="icon-button"
          name="IconButton"
          description="Botão só de ícone. label é obrigatório: é o texto que o leitor de tela anuncia. children aceita qualquer elemento: um caractere serve para protótipo, mas o normal é um ícone da sua biblioteca, com a cor e o tamanho que você passar."
          code={`// native, com @expo/vector-icons
import Ionicons from '@expo/vector-icons/Ionicons';

<IconButton label="Editar" variant="outline" intent="primary">
  <Ionicons name="pencil" size={18} color={themeColor(theme, 'primary')} />
</IconButton>

// web, com qualquer SVG (lucide-react, por exemplo)
<IconButton label="Excluir" variant="solid" intent="error">
  <Trash2 size={18} />
</IconButton>

// protótipo
<IconButton label="Fechar">✕</IconButton>`}
        >
          <IconButton label="Fechar">✕</IconButton>
          <IconButton label="Editar" variant="outline" intent="primary">
            ✎
          </IconButton>
          <IconButton label="Excluir" variant="solid" intent="error">
            ✕
          </IconButton>
        </Demo>

        <Demo
          id="link"
          name="Link"
          description="Com href renderiza uma âncora na web; no React Native, use onPress."
          code={`<Link href="https://www.radix-ui.com/primitives">Radix</Link>
<Link intent="error" underline="always">Cancelar assinatura</Link>`}
        >
          <Link href="https://www.radix-ui.com/primitives">Radix</Link>
          <Link intent="error" underline="always">
            Cancelar assinatura
          </Link>
        </Demo>
      </YStack>
    </Section>
  );
}

export function FormSection() {
  return (
    <Section title="Formulário" subtitle="">
      <YStack gap={6}>
        <Demo
          id="input"
          name="Input"
          description="API normalizada: onChangeText, secure e inputMode valem nas duas plataformas."
          code={`<Input placeholder="voce@empresa.com" inputMode="email" />
<Input secure placeholder="Senha" />
<Input error defaultValue="inválido" />`}
        >
          <YStack width={240} gap={2}>
            <Input placeholder="voce@empresa.com" inputMode="email" />
            <Input secure defaultValue="senha" />
            <Input error defaultValue="inválido" />
          </YStack>
        </Demo>

        <Demo
          id="label"
          name="Label + HelperText"
          description="Os dois átomos que completam um campo: rótulo com required e mensagem de ajuda ou de erro. htmlFor e id associam rótulo e campo na web; no native o par é aceito e ignorado."
          code={`<Label htmlFor="email" required>E-mail</Label>
<Input id="email" placeholder="voce@empresa.com" error />
<HelperText error>Informe um e-mail válido.</HelperText>`}
        >
          <YStack width={260} gap={1}>
            <Label htmlFor="docs-email" required>
              E-mail
            </Label>
            <Input id="docs-email" placeholder="voce@empresa.com" error />
            <HelperText error>Informe um e-mail válido.</HelperText>
          </YStack>
        </Demo>

        <Demo
          id="controls"
          name="Checkbox, Radio e Switch"
          description="Funcionam controlados ou não-controlados. O Checkbox tem estado indeterminate."
          code={`<Checkbox label="Aceito" defaultChecked />
<Checkbox label="Parcial" indeterminate />
<Switch label="Notificações" checked={on} onCheckedChange={setOn} />

<RadioGroup defaultValue="pix" direction="row">
  <Radio value="pix" label="Pix" />
  <Radio value="boleto" label="Boleto" />
</RadioGroup>`}
        >
          <YStack gap={3}>
            <Checkbox label="Aceito" defaultChecked />
            <Checkbox label="Parcial" indeterminate />
            <Switch label="Notificações" defaultChecked />
            <RadioGroup defaultValue="pix" direction="row">
              <Radio value="pix" label="Pix" />
              <Radio value="boleto" label="Boleto" />
            </RadioGroup>
          </YStack>
        </Demo>
      </YStack>
    </Section>
  );
}

export function DataSection() {
  return (
    <Section title="Exibição de dados" subtitle="">
      <YStack gap={6}>
        <Demo
          id="badge-chip"
          name="Badge e Chip"
          description="Badge é status estático, em size sm ou md. Chip é a versão interativa: clicável (onPress) e removível (onRemove)."
          code={`<Badge intent="success">Ativo</Badge>
<Badge size="sm" intent="warning">3</Badge>
<Chip intent="primary" onRemove={() => {}}>tag</Chip>`}
        >
          <Badge intent="success">Ativo</Badge>
          <Badge intent="warning">Pendente</Badge>
          <Badge size="sm" intent="error">
            3
          </Badge>
          <Chip intent="primary" onRemove={() => {}}>
            haquick
          </Chip>
          <Chip variant="solid" intent="secondary">
            design-system
          </Chip>
        </Demo>

        <Demo
          id="avatar"
          name="Avatar"
          description="Imagem via src ou iniciais, em cinco tamanhos: xs (20px), sm (28), md (40), lg (56) e xl (72). Na web renderiza uma tag img; no native, o Image do React Native."
          code={`<Avatar size="xs" initials="AS" />
<Avatar initials="AS" />
<Avatar size="xl" initials="CN" intent="success" />`}
        >
          <Avatar size="xs" initials="AS" />
          <Avatar size="sm" initials="AS" />
          <Avatar initials="BC" intent="secondary" />
          <Avatar size="lg" initials="CN" intent="success" />
          <Avatar size="xl" initials="DE" intent="info" />
        </Demo>

        <Demo
          id="list"
          name="List e ListItem"
          description="Lista com slots leading e trailing."
          code={`<List>
  <ListItem
    title="Ana Silva"
    subtitle="ana@empresa.com"
    leading={<Avatar size="sm" initials="AS" />}
    trailing={<Badge intent="success">Ativo</Badge>}
  />
</List>`}
        >
          <List width={320}>
            <ListItem
              title="Ana Silva"
              subtitle="ana@empresa.com"
              leading={<Avatar size="sm" initials="AS" />}
              trailing={<Badge intent="success">Ativo</Badge>}
            />
            <ListItem
              title="Bruno Costa"
              subtitle="bruno@empresa.com"
              leading={<Avatar size="sm" initials="BC" />}
              trailing={<Badge intent="warning">Pendente</Badge>}
            />
          </List>
        </Demo>

        <Demo
          id="timeline"
          name="Timeline"
          description="Linha do tempo com marcador e conector. Use TimelineItem dentro de Timeline: o último item não desenha o conector."
          code={`<Timeline>
  <TimelineItem intent="success" title="Pedido criado" subtitle="10:32" />
  <TimelineItem intent="primary" title="Em separação" subtitle="11:05" />
  <TimelineItem intent="neutral" variant="outlined" title="A caminho" />
</Timeline>`}
        >
          <YStack width={300}>
            <Timeline>
              <TimelineItem intent="success" title="Pedido criado" subtitle="10:32" />
              <TimelineItem intent="primary" title="Em separação" subtitle="11:05" />
              <TimelineItem intent="neutral" variant="outlined" title="A caminho" />
            </Timeline>
          </YStack>
        </Demo>
      </YStack>
    </Section>
  );
}

export function FeedbackSection() {
  return (
    <Section title="Feedback" subtitle="">
      <YStack gap={6}>
        <Demo
          id="alert"
          name="Alert"
          description="Mensagem com title, corpo e slots icon/action. Variantes outline, soft e solid."
          code={`<Alert intent="success" variant="soft" title="Publicado">
  A versão 2.1 já está no ar.
</Alert>`}
        >
          <YStack gap={2} width="100%">
            <Alert intent="success" variant="soft" title="Publicado">
              A versão 2.1 já está no ar.
            </Alert>
            <Alert intent="error" title="Falha no envio">
              Não conseguimos processar o arquivo.
            </Alert>
          </YStack>
        </Demo>

        <Demo
          id="loading"
          name="Spinner, Progress e Skeleton"
          description="Spinner para carregamento sem percentual; Progress quando há valor conhecido; Skeleton como placeholder de conteúdo."
          code={`<Spinner intent="primary" />
<Progress value={65} intent="success" />
<Skeleton variant="text" width="70%" />`}
        >
          <YStack gap={3} width="100%">
            <XStack gap={3} align="center">
              <Spinner intent="primary" />
              <Spinner intent="success" size="lg" />
            </XStack>
            <Progress value={65} intent="success" />
            <Skeleton variant="text" width="70%" />
          </YStack>
        </Demo>
      </YStack>
    </Section>
  );
}

export function LayoutSection() {
  return (
    <Section
      title="Layout"
      subtitle="Primitivos de flexbox. O eixo vem de XStack/YStack; o espaçamento, da prop gap."
    >
      <YStack gap={6}>
        <Demo
          id="stacks"
          name="XStack e YStack"
          description="Atalhos de flexbox com align, justify, wrap e fill. gap e padding são passos da escala de espaçamento, não pixels (veja a tabela abaixo). fill cresce para ocupar o espaço livre e, no native, também encolhe: dois Button fullWidth em YStack fill dividem a linha."
          code={`<XStack gap={3} align="center" justify="between">
  <Typography variant="subtitle2">Título</Typography>
  <Button size="sm">Ação</Button>
</XStack>`}
        >
          <YStack width="100%" gap={2}>
            <XStack gap={3} align="center" justify="between" width="100%">
              <Typography variant="subtitle2">Título</Typography>
              <Button size="sm">Ação</Button>
            </XStack>
          </YStack>
        </Demo>

        <section id="spacing">
          <YStack gap={2}>
            <Typography variant="h6">Escala de espaçamento</Typography>
            <Typography variant="body2" intent="neutral">
              Passos de gap e padding, em px. Atenção ao começo: o passo 1 é 2px (espaço
              mínimo, entre linhas de um mesmo bloco) e o 2 já é 8px. Daí em diante a escala anda
              de 4 em 4 até 16 e depois de 8 em 8.
            </Typography>
            <Card raised={1}>
              <table className="api-table">
                <thead>
                  <tr>
                    <th>passo</th>
                    <th>px</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(SPACING).map(([step, px]) => (
                    <tr key={step}>
                      <td>
                        <code>{step}</code>
                      </td>
                      <td>{px}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </YStack>
        </section>

        <Demo
          id="divider-spacer"
          name="Divider e Spacer"
          description="Divider é a linha; Spacer é espaço fixo (size) ou elástico (fill)."
          code={`<Divider />
<XStack align="center">
  <Typography>Início</Typography>
  <Spacer fill />
  <Typography>Fim</Typography>
</XStack>`}
        >
          <YStack width="100%" gap={3}>
            <Divider />
            <XStack align="center" width="100%">
              <Typography variant="body2">Início</Typography>
              <Spacer fill />
              <Typography variant="body2">Fim</Typography>
            </XStack>
          </YStack>
        </Demo>

        <Demo
          id="card"
          name="Card"
          description="Superfície base. A prop raised aceita uma elevação de 0 a 5 da escala de sombras. Com onPress o card inteiro vira botão: feedback de toque do tema, papel de botão e, na web, foco e Enter/espaço."
          code={`<Card raised={2} gap={3}>...</Card>

<Card raised={1} onPress={() => abrir(partida)}>
  <Typography variant="subtitle2">Partida de sábado</Typography>
</Card>`}
        >
          {([0, 2, 4] as const).map((n) => (
            <Card key={n} raised={n} width={110}>
              <Typography variant="caption">raised={n}</Typography>
            </Card>
          ))}
          <Card raised={1} width={160} onPress={() => {}}>
            <Typography variant="caption">clicável</Typography>
          </Card>
        </Demo>

        <Demo
          id="card-parts"
          name="Partes do Card"
          description="CardHeader, CardContent, CardFooter e CardTitle, para quando cabeçalho, corpo e ações precisam de tratamento próprio."
          code={`<Card raised={2}>
  <CardHeader>
    <Avatar initials="AS" />
    <CardTitle subtitle="ana@empresa.com">Ana Silva</CardTitle>
    <Badge intent="success">Ativo</Badge>
  </CardHeader>
  <CardContent>...</CardContent>
  <CardFooter divided justify="end">
    <Button size="sm">Ver perfil</Button>
  </CardFooter>
</Card>`}
        >
          <Card raised={2} width={330}>
            <CardHeader>
              <Avatar initials="AS" />
              <CardTitle subtitle="ana@empresa.com">Ana Silva</CardTitle>
              <Badge intent="success">Ativo</Badge>
            </CardHeader>
            <CardContent>
              <Typography variant="body2" intent="neutral">
                Engenheira de plataforma.
              </Typography>
            </CardContent>
            <CardFooter divided justify="end">
              <Button size="sm">Ver perfil</Button>
            </CardFooter>
          </Card>
        </Demo>
      </YStack>
    </Section>
  );
}

export function WebOnlySection() {
  return (
    <Section
      title="Exclusivo de web"
      subtitle="Componentes que só existem em uma plataforma saem apenas do entry point dela."
    >
      <YStack gap={6}>
      <Demo
        id="grid"
        name="Grid"
        description="Grade de 12 colunas com a API do Grid v2 do MUI: container, size, offset, spacing e columns. size aceita um número ou um valor por breakpoint — xs 0, sm 600, md 900, lg 1200 e xl 1536. Estreite a janela para ver os cortes."
        code={`<Grid container spacing={3}>
  <Grid size={{ xs: 12, sm: 6, md: 3 }}>…</Grid>
  <Grid size={{ xs: 12, sm: 6, md: 3 }}>…</Grid>
  <Grid size={6} offset={{ md: 3 }}>…</Grid>
  <Grid size="grow">…</Grid>

  {/* aninhado: um container também é item */}
  <Grid container spacing={2} size={{ xs: 12, md: 8 }}>
    <Grid size={6}>…</Grid>
    <Grid size={6}>…</Grid>
  </Grid>
</Grid>`}
      >
        <YStack width="100%" gap={4}>
          <Grid container spacing={2}>
            {['12 / 6 / 3', '12 / 6 / 3', '12 / 6 / 3', '12 / 6 / 3'].map((label, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card raised={1} padding={3}>
                  <Typography variant="subtitle2">{label}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={2}>
            <Grid size={6}>
              <Card raised={1} padding={3}>
                <Typography variant="subtitle2">size 6</Typography>
              </Card>
            </Grid>
            <Grid size={4} offset={2}>
              <Card raised={1} padding={3}>
                <Typography variant="subtitle2">size 4, offset 2</Typography>
              </Card>
            </Grid>
            <Grid size="auto">
              <Card raised={1} padding={3}>
                <Typography variant="subtitle2">auto</Typography>
              </Card>
            </Grid>
            <Grid size="grow">
              <Card raised={1} padding={3}>
                <Typography variant="subtitle2">grow</Typography>
              </Card>
            </Grid>
          </Grid>

          <Grid container spacing={4}>
            <Grid container spacing={2} size={{ xs: 12, md: 8 }}>
              <Grid size={6}>
                <Card raised={1} padding={3}>
                  <Typography variant="subtitle2">aninhado 6</Typography>
                </Card>
              </Grid>
              <Grid size={6}>
                <Card raised={1} padding={3}>
                  <Typography variant="subtitle2">aninhado 6</Typography>
                </Card>
              </Grid>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Card raised={1} padding={3}>
                <Typography variant="subtitle2">lateral 4</Typography>
              </Card>
            </Grid>
          </Grid>
        </YStack>
      </Demo>

      <Demo
        id="table"
        name="DataTable"
        description="Ordenação, busca global, paginação e seleção, sobre o TanStack Table. Renderiza um elemento table, com th/scope e aria-sort."
        code={`const columns: ColumnDef<Order>[] = [
  { accessorKey: 'id', header: 'Pedido' },
  { accessorKey: 'customer', header: 'Cliente' },
  { accessorKey: 'total', header: 'Total' },
];

<DataTable data={orders} columns={columns} sortable filterable pageSize={5} />`}
      >
        <YStack width="100%">
          <DataTable label="Pedidos" data={ORDERS} columns={ORDER_COLUMNS} sortable pageSize={3} />
        </YStack>
      </Demo>

      <Demo
        id="tooltip"
        name="Tooltip"
        description="Acionado por hover e por foco de teclado, com o comportamento do Radix."
        code={`import { Tooltip } from 'haquick/web';

<Tooltip label="Salva sem sair da página">
  <Button>Salvar</Button>
</Tooltip>`}
      >
        <Tooltip label="Salva sem sair da página">
          <Button>Salvar</Button>
        </Tooltip>
        <Tooltip label="Aparece abaixo" placement="bottom">
          <Button variant="outline" intent="neutral">
            Abaixo
          </Button>
        </Tooltip>
      </Demo>
      </YStack>
    </Section>
  );
}

type Order = { id: string; customer: string; total: string };

const ORDERS: Order[] = [
  { id: 'PED-1042', customer: 'Ana Silva', total: 'R$ 1.280,50' },
  { id: 'PED-1041', customer: 'Bruno Costa', total: 'R$ 340,00' },
  { id: 'PED-1040', customer: 'Carla Nunes', total: 'R$ 89,90' },
  { id: 'PED-1039', customer: 'Diego Alves', total: 'R$ 2.450,00' },
];

const ORDER_COLUMNS: ColumnDef<Order>[] = [
  { accessorKey: 'id', header: 'Pedido' },
  { accessorKey: 'customer', header: 'Cliente' },
  { accessorKey: 'total', header: 'Total' },
];

export function OverlaySection() {
  const [dialog, setDialog] = useState(false);
  const [sheet, setSheet] = useState(false);

  return (
    <Section
      title="Sobreposição"
      subtitle="Os dois prendem o foco, fecham no Esc e travam a rolagem de fundo. Na web isso vem do Radix; no native, do Modal do React Native e do @gorhom/bottom-sheet."
    >
      <YStack gap={6}>
        <Demo
          id="dialog"
          name="Dialog"
          description="Diálogo centrado. Na web, o Radix cuida do portal, do foco preso, do retorno do foco ao fechar e do par aria-labelledby/aria-describedby."
          code={`<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Excluir projeto"
  description="Esta ação não pode ser desfeita."
  footer={<Button intent="error">Excluir</Button>}
/>`}
        >
          <Button onPress={() => setDialog(true)}>Abrir diálogo</Button>
          <Dialog
            open={dialog}
            onOpenChange={setDialog}
            title="Excluir projeto"
            description="Esta ação não pode ser desfeita."
            footer={
              <>
                <Button variant="ghost" intent="neutral" onPress={() => setDialog(false)}>
                  Cancelar
                </Button>
                <Button intent="error" onPress={() => setDialog(false)}>
                  Excluir
                </Button>
              </>
            }
          />
        </Demo>

        <Demo
          id="bottom-sheet"
          name="BottomSheet"
          description="Folha ancorada à base. No React Native, arraste com inércia e snap points pelo @gorhom/bottom-sheet; na web, um diálogo ancorado à base. A API é a mesma."
          code={`<BottomSheet
  open={open}
  onOpenChange={setOpen}
  title="Filtrar pedidos"
  snapPoints={['50%']}
/>`}
        >
          <Button variant="outline" intent="neutral" onPress={() => setSheet(true)}>
            Abrir folha
          </Button>
          <BottomSheet
            open={sheet}
            onOpenChange={setSheet}
            title="Filtrar pedidos"
            description="As escolhas valem só para esta sessão."
            snapPoints={['50%']}
            footer={<Button onPress={() => setSheet(false)}>Aplicar</Button>}
          >
            <YStack gap={2}>
              <Label>Cliente</Label>
              <Input placeholder="Nome ou e-mail" />
            </YStack>
          </BottomSheet>
        </Demo>
      </YStack>
    </Section>
  );
}

export function MotionSection() {
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);

  return (
    <Section
      title="Movimento"
      subtitle="Transições de CSS na web, Animated no React Native. A API é a mesma: as velocidades quick, medium e slow valem 150, 300 e 450 ms nas duas plataformas."
    >
      <YStack gap={6}>
        <Demo
          id="fade"
          name="Fade"
          description="Transição de opacidade. Com unmountOnExit o elemento sai da árvore ao final e libera o espaço no layout; sem ele, fica montado e invisível."
          code={`<Fade visible={visivel} speed="medium">
  <Card raised={2}>...</Card>
</Fade>

<Fade visible={visivel} unmountOnExit>...</Fade>`}
        >
          <YStack gap={3} width={300}>
            <Button size="sm" onPress={() => setVisible((v) => !v)}>
              {visible ? 'Esconder' : 'Mostrar'}
            </Button>
            <Fade visible={visible}>
              <Card raised={2}>
                <Typography variant="body2">Some e volta pela opacidade.</Typography>
              </Card>
            </Fade>
          </YStack>
        </Demo>

        <Demo
          id="collapse"
          name="Collapse"
          description="Anima a altura de 0 até a altura do conteúdo, medida automaticamente."
          code={`<Collapse open={aberto}>
  <Card raised={1}>...</Card>
</Collapse>`}
        >
          <YStack gap={3} width={320}>
            <Button size="sm" onPress={() => setOpen((v) => !v)}>
              {open ? 'Fechar' : 'Abrir'}
            </Button>
            <Collapse open={open}>
              <Card raised={1}>
                <Typography variant="body2" intent="neutral">
                  A altura é medida e animada de 0 até o valor real.
                </Typography>
              </Card>
            </Collapse>
          </YStack>
        </Demo>

        <Demo
          id="accordion"
          name="Accordion"
          description="Construído sobre o Collapse. Cada item é independente: para permitir só um aberto por vez, controle open e onOpenChange no app."
          code={`<Accordion>
  <AccordionItem title="Primeira" defaultOpen>
    Conteúdo.
  </AccordionItem>
  <AccordionItem title="Segunda">Conteúdo.</AccordionItem>
</Accordion>`}
        >
          <YStack width={360}>
            <Accordion>
              <AccordionItem title="O que é universal?" defaultOpen>
                As props. Muda só de qual entry point você importa.
              </AccordionItem>
              <AccordionItem title="Preciso configurar alguma coisa?">
                Não. Importe a folha de estilo uma vez e use.
              </AccordionItem>
            </Accordion>
          </YStack>
        </Demo>
      </YStack>
    </Section>
  );
}


export function PageSection() {
  return (
    <Section
      title="Página"
      subtitle="Peças de tela: o contêiner, o cabeçalho e os estados de uma página."
    >
      <YStack gap={6}>
        <Demo
          id="screen"
          name="Screen"
          description="Raiz de uma tela. Aplica o fundo do tema, o padding padrão (16px) e maxWidth centralizado. No native rola por padrão (scroll={false} para telas com lista própria); na web quem rola é o documento."
          code={`<Screen maxWidth={720}>
  <YStack gap={4}>...</YStack>
</Screen>

<Screen scroll={false} padded={false}>
  <FlatList ... />
</Screen>`}
        >
          <Typography variant="body2" intent="neutral">
            Veja o código abaixo: Screen ocupa a tela inteira e não cabe numa demonstração.
          </Typography>
        </Demo>

        <Demo
          id="page-header"
          name="PageHeader"
          description="Título h4 com subtítulo, botão de voltar (onBack), um slot leading e ações à direita. divided põe uma linha embaixo."
          code={`<PageHeader
  title="Partidas"
  subtitle="12 nesta temporada"
  onBack={() => navigation.goBack()}
  actions={<Button size="sm">Nova</Button>}
  divided
/>`}
        >
          <YStack width="100%">
            <PageHeader
              title="Partidas"
              subtitle="12 nesta temporada"
              onBack={() => {}}
              actions={<Button size="sm">Nova</Button>}
              divided
            />
          </YStack>
        </Demo>

        <Demo
          id="empty-state"
          name="EmptyState"
          description="Estado vazio centralizado: ícone (texto ou elemento), título, descrição e uma ação."
          code={`<EmptyState
  icon="⚽"
  title="Nenhuma partida ainda"
  description="Crie a primeira para começar a registrar o placar."
  action={<Button>Criar partida</Button>}
/>`}
        >
          <YStack width="100%">
            <EmptyState
              icon="⚽"
              title="Nenhuma partida ainda"
              description="Crie a primeira para começar a registrar o placar."
              action={<Button>Criar partida</Button>}
            />
          </YStack>
        </Demo>

        <Demo
          id="stat-card"
          name="StatCard"
          description="Número em destaque com rótulo, dica e um slot trailing. Pensado para ir numa XStack wrap: cada um tem base de 180px e cresce."
          code={`<XStack gap={3} wrap>
  <StatCard label="Gols" value={42} hint="+6 no mês" intent="success" />
  <StatCard label="Partidas" value={12} />
</XStack>`}
        >
          <XStack gap={3} wrap width="100%">
            <StatCard label="Gols" value={42} hint="+6 no mês" intent="success" />
            <StatCard label="Partidas" value={12} />
          </XStack>
        </Demo>
      </YStack>
    </Section>
  );
}

export function ChatSection() {
  return (
    <Section
      title="Chat"
      subtitle="Peças de uma interface de conversa: mensagem, chamada de ferramenta e o campo de envio."
    >
      <YStack gap={6}>
        <Demo
          id="message"
          name="Message e MessageList"
          description="role define o lado e o estilo: user, assistant ou system. streaming mostra o cursor; status sinaliza envio e erro. MessageList empilha as mensagens e mostra empty quando isEmpty."
          code={`<MessageList>
  <Message role="user">Qual o placar de ontem?</Message>
  <Message role="assistant" author="Assistente">3 a 1 para o time A.</Message>
</MessageList>`}
        >
          <YStack width="100%" gap={2}>
            <Message role="user">Qual o placar de ontem?</Message>
            <Message role="assistant" author="Assistente">
              3 a 1 para o time A.
            </Message>
          </YStack>
        </Demo>

        <Demo
          id="tool-call"
          name="ToolCall"
          description="Bloco recolhível com o nome da ferramenta, o status e, abertos, os argumentos e o resultado."
          code={`<ToolCall name="buscar_partidas" status="success" args='{"time":"A"}' result="3 partidas" />`}
        >
          <YStack width="100%">
            <ToolCall name="buscar_partidas" status="success" args='{"time":"A"}' result="3 partidas" />
          </YStack>
        </Demo>

        <Demo
          id="composer"
          name="Composer e Suggestions"
          description="Campo de envio com botão, busy (troca o envio por parar, com onStop) e slots leading e header. Suggestions mostra atalhos clicáveis."
          code={`const [text, setText] = useState('');

<Suggestions items={['Placar de hoje', 'Artilheiros']} onSelect={setText} />
<Composer value={text} onChangeText={setText} onSend={enviar} placeholder="Pergunte algo" />`}
        >
          <Typography variant="body2" intent="neutral">
            O Composer completo aparece no ChatTemplate, na seção Templates.
          </Typography>
        </Demo>
      </YStack>
    </Section>
  );
}

export function TemplatesSection() {
  return (
    <Section
      title="Templates"
      subtitle="Telas prontas montadas com os próprios componentes. Cada uma recebe conteúdo por props e slots, com a mesma API nas duas plataformas."
    >
      <YStack gap={4}>
        <CodeBlock>{`<ListTemplate
  title="Jogadores"
  search={{ placeholder: 'Buscar', value: busca, onChangeText: setBusca }}
  loading={carregando}
  empty={jogadores.length === 0}
  emptyState={<EmptyState title="Nenhum jogador" />}
>
  {jogadores.map((j) => <ListItem key={j.id} title={j.nome} />)}
</ListTemplate>

<DetailTemplate
  title="Ana Silva"
  onBack={voltar}
  sections={[{ title: 'Contato', content: <Typography>ana@empresa.com</Typography> }]}
  footer={<Button>Editar</Button>}
/>

<DashboardTemplate
  title="Temporada"
  stats={[{ label: 'Gols', value: 42 }, { label: 'Partidas', value: 12 }]}
>
  ...
</DashboardTemplate>

<AuthTemplate title="Entrar" brand="haquick" footer={<Link>Criar conta</Link>}>
  <Input label="E-mail" inputMode="email" />
  <Button fullWidth>Entrar</Button>
</AuthTemplate>

<ChatTemplate title="Assistente" composer={{ value, onChangeText: setValue, onSend }}>
  <MessageList>...</MessageList>
</ChatTemplate>`}</CodeBlock>
        <Typography variant="body2" intent="neutral">
          As props completas de cada template estão na Referência de props.
        </Typography>
      </YStack>
    </Section>
  );
}
