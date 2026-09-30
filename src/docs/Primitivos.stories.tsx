import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Info, LayoutGrid, List as ListIcon } from 'lucide-react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Autocomplete,
  Avatar,
  Breadcrumbs,
  Drawer,
  ListItemIcon,
  Menu,
  Popover,
  Snackbar,
  Step,
  StepLabel,
  Stepper,
  Badge,
  Pagination,
  Box,
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  LinearProgress,
  Link,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from '../primitives';

const meta: Meta = {
  title: 'Fundamentos/Primitivos',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Primitivos do MUI reexportados pelo DS, já com o tema do produto. Nas aplicações, importe daqui — nunca de `@mui/material`. Cores e espaçamentos só por tema/tokens (`color="text.secondary"`, `p: 2`), nunca literais.',
      },
    },
  },
};
export default meta;

export const Tipografia: StoryObj = {
  render: () => (
    <Stack spacing={1}>
      <Typography variant="h4">Título h4 (Manrope)</Typography>
      <Typography variant="h6">Título h6 (Manrope)</Typography>
      <Typography variant="body1">Corpo body1 (Inter) — texto corrido das telas.</Typography>
      <Typography variant="body2" color="text.secondary">Corpo body2 secundário — legendas e apoio.</Typography>
      <Typography variant="caption" color="text.secondary">caption — metadados (autor, data).</Typography>
      <Link href="#">Link</Link>
    </Stack>
  ),
};

export const Layout: StoryObj = {
  render: () => (
    <Grid container spacing={2}>
      {['Empresa', 'Projeto', 'Metodologia'].map((t) => (
        <Grid key={t} size={{ xs: 12, md: 4 }}>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography variant="subtitle2">{t}</Typography>
            <Typography variant="body2" color="text.secondary">Grid + Paper para blocos de conteúdo.</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  ),
};

export const CardDeInformacao: StoryObj = {
  name: 'Card de informação',
  render: () => (
    <Card variant="outlined" sx={{ maxWidth: 420 }}>
      <CardHeader title="Vitrine Virtual Portfolio" subheader="Informações do sistema" />
      <Divider />
      <CardContent>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" color="text.secondary">Versão da API</Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>0.1.0</Typography>
        </Stack>
      </CardContent>
      <CardActions>
        <Button size="small">Atualizar</Button>
        <Tooltip title="Mais informações">
          <IconButton size="small" aria-label="Mais informações">
            <Info size={18} />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  ),
};

export const CardClicavel: StoryObj = {
  name: 'Card clicável',
  render: () => (
    <Card variant="outlined" sx={{ maxWidth: 260 }}>
      <CardActionArea onClick={() => undefined} sx={{ p: 1.5 }}>
        <Typography variant="caption" color="text.secondary">A04</Typography>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>Arquitetura de processos</Typography>
        <Typography variant="caption" color="text.secondary">Card inteiro é um botão (teclado e leitor de tela).</Typography>
      </CardActionArea>
    </Card>
  ),
};

export const Carregamento: StoryObj = {
  render: () => (
    <Stack spacing={2} sx={{ maxWidth: 420 }}>
      <Skeleton variant="text" width="60%" />
      <Skeleton variant="rounded" height={64} />
      <Box>
        <CircularProgress size={24} />
      </Box>
    </Stack>
  ),
};

export const Formulario: StoryObj = {
  name: 'Formulário',
  render: () => (
    <Stack spacing={2} sx={{ maxWidth: 420 }}>
      <TextField label="Nome" required fullWidth helperText="Como aparece nas telas." />
      <TextField label="E-mail" type="email" fullWidth error helperText="Informe um e-mail válido." />
      <TextField select label="Papel" defaultValue="Analista" fullWidth>
        <MenuItem value="Analista">Analista</MenuItem>
        <MenuItem value="GestorProjeto">Gestor de Projeto</MenuItem>
      </TextField>
      <FormControlLabel control={<Checkbox />} label="Administrador" />
      <FormControlLabel control={<Switch defaultChecked />} label="Ativo" />
    </Stack>
  ),
};

export const TabelaSimples: StoryObj = {
  name: 'Tabela simples',
  render: () => (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Nome</TableCell>
            <TableCell>E-mail</TableCell>
            <TableCell>Papéis</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow hover>
            <TableCell>Carla Mendes</TableCell>
            <TableCell>carla@vitrine.local</TableCell>
            <TableCell>
              <Chip size="small" label="Mapeamento de Processos · Analista" />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  ),
};

export const Dialogo: StoryObj = {
  name: 'Diálogo',
  render: function Render() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="contained" onClick={() => setOpen(true)}>Abrir</Button>
        <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
          <DialogTitle>Definir papel</DialogTitle>
          <DialogContent>
            <List dense>
              <ListItem><ListItemText primary="Mapeamento de Processos" secondary="Empresa Exemplo Alfa" /></ListItem>
            </List>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancelar</Button>
            <Button variant="contained" onClick={() => setOpen(false)}>Salvar</Button>
          </DialogActions>
        </Dialog>
      </>
    );
  },
};

export const Progresso: StoryObj = {
  render: () => (
    <Stack spacing={1} sx={{ maxWidth: 320 }}>
      <Typography variant="caption" color="text.secondary">3 de 9 artefatos concluídos</Typography>
      <LinearProgress variant="determinate" value={33} />
      <Avatar>C</Avatar>
    </Stack>
  ),
};

export const AlternanciaDeVisualizacao: StoryObj = {
  name: 'Alternância de visualização',
  render: function Render() {
    const [modo, setModo] = useState<'lista' | 'cards'>('lista');
    return (
      <ToggleButtonGroup
        value={modo}
        exclusive
        size="small"
        onChange={(_, novoModo) => novoModo && setModo(novoModo)}
        aria-label="Modo de visualização"
      >
        <ToggleButton value="lista" aria-label="Lista">
          <ListIcon size={18} />
        </ToggleButton>
        <ToggleButton value="cards" aria-label="Cards">
          <LayoutGrid size={18} />
        </ToggleButton>
      </ToggleButtonGroup>
    );
  },
};

export const Abas: StoryObj = {
  name: 'Abas',
  render: function Render() {
    const [aba, setAba] = useState(0);
    return (
      <Box sx={{ maxWidth: 480 }}>
        <Tabs value={aba} onChange={(_, novaAba: number) => setAba(novaAba)} aria-label="Exemplo de abas">
          <Tab label="Apresentação" />
          <Tab label="Metodologia" />
          <Tab label="Artefatos" />
          <Tab label="Glossário" />
        </Tabs>
        <Box sx={{ p: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Conteúdo da aba {aba + 1}.
          </Typography>
        </Box>
      </Box>
    );
  },
};

export const Alertas: StoryObj = {
  render: () => (
    <Stack spacing={1.5} sx={{ maxWidth: 520 }}>
      <Alert severity="info">Informação neutra.</Alert>
      <Alert severity="success">Operação concluída.</Alert>
      <Alert severity="warning">Atenção: verifique antes de salvar.</Alert>
      <Alert severity="error">Não foi possível falar com a API. Tente de novo em instantes.</Alert>
    </Stack>
  ),
};

export const MenuSuspenso: StoryObj = {
  render: () => {
    const [ancora, setAncora] = useState<HTMLElement | null>(null);
    return (
      <>
        <Button variant="contained" onClick={(e) => setAncora(e.currentTarget)}>
          Novo
        </Button>
        <Menu anchorEl={ancora} open={!!ancora} onClose={() => setAncora(null)}>
          {['Macroprocesso', 'Processo', 'Subprocesso'].map((t) => (
            <MenuItem key={t} onClick={() => setAncora(null)}>
              <ListItemIcon>
                <Info size={18} />
              </ListItemIcon>
              {t}
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  },
};

export const BuscaEmLista: StoryObj = {
  render: () => <Autocomplete options={['1.1 Planejamento', '1.2 Governança', '2.1 Comercial']} renderInput={(params) => <TextField {...params} label="Macroprocesso" />} sx={{ maxWidth: 320 }} />,
};

export const TrilhaDeNavegacao: StoryObj = {
  render: () => (
    <Breadcrumbs aria-label="Onde você está">
      <Link href="#">Projetos</Link>
      <Link href="#">Mapeamento de Processos</Link>
      <Typography color="text.primary">A04 · Arquitetura de Processos</Typography>
    </Breadcrumbs>
  ),
};

export const AjudaContextual: StoryObj = {
  render: () => {
    const [ancora, setAncora] = useState<HTMLElement | null>(null);
    return (
      <>
        <IconButton aria-label="Ajuda" onClick={(e) => setAncora(e.currentTarget)}>
          <Info size={18} />
        </IconButton>
        <Popover open={!!ancora} anchorEl={ancora} onClose={() => setAncora(null)}>
          <Typography variant="body2" sx={{ p: 2, maxWidth: 280 }}>
            Alta: impacto estratégico, financeiro, legal ou direto no cliente.
          </Typography>
        </Popover>
      </>
    );
  },
};

export const AvisoRapido: StoryObj = {
  render: () => {
    const [aberto, setAberto] = useState(false);
    return (
      <>
        <Button onClick={() => setAberto(true)}>Salvar</Button>
        <Snackbar open={aberto} autoHideDuration={4000} onClose={() => setAberto(false)}>
          <Alert severity="success" variant="filled" onClose={() => setAberto(false)}>
            Alterações salvas
          </Alert>
        </Snackbar>
      </>
    );
  },
};

export const PainelLateral: StoryObj = {
  render: () => {
    const [aberto, setAberto] = useState(false);
    return (
      <>
        <Button onClick={() => setAberto(true)}>Detalhes da linha</Button>
        <Drawer anchor="right" open={aberto} onClose={() => setAberto(false)}>
          <Box sx={{ p: 3, width: 360 }}>
            <Typography variant="h6">1.1.3 Gerir riscos corporativos</Typography>
          </Box>
        </Drawer>
      </>
    );
  },
};

export const SecoesRecolhiveis: StoryObj = {
  render: () => (
    <Accordion defaultExpanded={false}>
      <AccordionSummary>Mais detalhes</AccordionSummary>
      <AccordionDetails>Mapeamento, entrega, classificação…</AccordionDetails>
    </Accordion>
  ),
};

export const Passos: StoryObj = {
  render: () => (
    <Stepper activeStep={1}>
      {['Iniciação', 'Diagnóstico', 'Estruturação', 'Evolução', 'Encerramento'].map((e) => (
        <Step key={e}>
          <StepLabel>{e}</StepLabel>
        </Step>
      ))}
    </Stepper>
  ),
};

export const ContadorEPaginacao: StoryObj = {
  render: () => (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Badge badgeContent={3} color="primary">
        <Button>Alertas</Button>
      </Badge>
      <Pagination count={10} />
    </Stack>
  ),
};
