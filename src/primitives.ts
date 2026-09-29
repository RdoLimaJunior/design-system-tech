// Primitivos do MUI, reexportados para as aplicações.
// As telas nunca importam @mui/material direto (ESLint): tudo passa por aqui, já com o tema do produto.
// Lista fechada de propósito — primitivo novo entra com story em Fundamentos/Primitivos.

// Layout e texto
export {
  Alert,
  Avatar,
  Box,
  Button,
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
  Tooltip,
  Typography,
} from '@mui/material';

// Formulário
export { Checkbox, FormControlLabel, FormHelperText, InputAdornment, MenuItem, Switch, TextField } from '@mui/material';

// Tabela simples (listas curtas; grade rica = DataTable)
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';

// Diálogo e lista
export { Dialog, DialogActions, DialogContent, DialogTitle, List, ListItem, ListItemButton, ListItemText } from '@mui/material';

// Alternância entre visualizações (ex.: Lista/Cards)
export { ToggleButton, ToggleButtonGroup } from '@mui/material';

// Navegação por abas dentro de uma página
export { Tab, Tabs } from '@mui/material';

export type {
  AlertProps,
  BoxProps,
  ButtonProps,
  CardProps,
  ChipProps,
  DialogProps,
  GridProps,
  LinkProps,
  PaperProps,
  StackProps,
  TextFieldProps,
  ToggleButtonGroupProps,
  TypographyProps,
} from '@mui/material';

export type { SxProps, Theme } from '@mui/material/styles';
