import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuItem, TextField } from '@mui/material';
import { FilterBar } from './FilterBar';

const meta: Meta<typeof FilterBar> = { title: 'Estrutura/FilterBar', component: FilterBar };
export default meta;
type S = StoryObj<typeof FilterBar>;

export const Padrao: S = {
  args: { showClear: true, onClear: () => {} },
  render: (args) => (
    <FilterBar {...args}>
      <TextField size="small" label="Buscar processo" />
      <TextField size="small" select label="Macroprocesso" defaultValue="" sx={{ minWidth: 200 }}>
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="1">1. Gestão Estratégica</MenuItem>
        <MenuItem value="2">2. Suprimentos</MenuItem>
      </TextField>
      <TextField size="small" select label="Status de mapeamento" defaultValue="" sx={{ minWidth: 200 }}>
        <MenuItem value="">Todos</MenuItem>
        <MenuItem value="m">Mapeado</MenuItem>
        <MenuItem value="n">Não mapeado</MenuItem>
      </TextField>
    </FilterBar>
  ),
};
