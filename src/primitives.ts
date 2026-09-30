// Primitivos do MUI, reexportados para as aplicações.
// As telas nunca importam @mui/material direto (ESLint): tudo passa por aqui, já com o tema do produto.
// Lista fechada de propósito — primitivo novo entra com story em Fundamentos/Primitivos.

// Layout e texto
export {
  Alert,
  AppBar,
  Avatar,
  Box,
  Button,
  ButtonBase,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Grid,
  IconButton,
  LinearProgress,
  Link,
  Paper,
  Skeleton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';

// Formulário
export { Checkbox, FormControlLabel, FormHelperText, InputAdornment, MenuItem, Switch, TextField } from '@mui/material';

// Menus, busca, navegação e ajuda contextual (30/09/2026: componentes que a Vitrine pedia e o DS não tinha)
export { Autocomplete, Breadcrumbs, ListItemIcon, Menu, Pagination, Popover } from '@mui/material';

// Estrutura e feedback: aviso rápido, painel lateral, seções recolhíveis, passos, contador
export { Accordion, AccordionDetails, AccordionSummary, Badge, Drawer, Snackbar, Step, StepLabel, Stepper } from '@mui/material';

// Tabela simples (listas curtas; grade rica = DataTable)
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

// Diálogo e lista
export { Dialog, DialogActions, DialogContent, DialogTitle, List, ListItem, ListItemButton, ListItemText, ListSubheader } from '@mui/material';

// Tema e responsividade (cores e pontos de quebra vêm do tema, nunca de literais)
export { useMediaQuery, useTheme } from '@mui/material';

// Alternância entre visualizações (ex.: Lista/Cards)
export { ToggleButton, ToggleButtonGroup } from '@mui/material';

// Navegação por abas dentro de uma página
export { Tab, Tabs } from '@mui/material';

export type {
  AlertProps,
  BoxProps,
  AutocompleteProps,
  ButtonProps,
  CardProps,
  ChipProps,
  DialogProps,
  DrawerProps,
  GridProps,
  LinkProps,
  PaperProps,
  SnackbarProps,
  StackProps,
  TextFieldProps,
  ToggleButtonGroupProps,
  TypographyProps,
} from '@mui/material';

export type { SxProps, Theme } from '@mui/material/styles';
