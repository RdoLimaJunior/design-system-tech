import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MenuItem, TextField } from '@mui/material';
import { SearchFilterBar } from './SearchFilterBar';

const meta: Meta<typeof SearchFilterBar> = {
  title: 'Estrutura/SearchFilterBar',
  component: SearchFilterBar,
  parameters: {
    docs: {
      description: {
        component:
          'Busca, filtros extras (children) e badges de filtro com contagem, nessa ordem. Vai logo abaixo dos indicadores (`StatCardGrid`) e acima da lista (`SimpleTable` ou `CardGrid`).',
      },
    },
  },
};
export default meta;
type S = StoryObj<typeof SearchFilterBar>;

type Filtro = 'todos' | 'genericos' | 'features';

function Exemplo({ comProduto }: { comProduto?: boolean }) {
  const [busca, setBusca] = useState('');
  const [chip, setChip] = useState<Filtro>('todos');
  const [produto, setProduto] = useState('todos');
  return (
    <SearchFilterBar<Filtro>
      search={busca}
      onSearchChange={setBusca}
      searchLabel="Buscar por código ou nome"
      chips={[
        { value: 'todos', label: 'Todos', count: 26 },
        { value: 'genericos', label: 'Genéricos', count: 20 },
        { value: 'features', label: 'Features', count: 6 },
      ]}
      chip={chip}
      onChipChange={setChip}
      chipsLabel="Filtrar artefatos"
    >
      {comProduto && (
        <TextField select size="small" label="Produto" value={produto} onChange={(e) => setProduto(e.target.value)} sx={{ minWidth: 240 }}>
          <MenuItem value="todos">Todos os Produtos</MenuItem>
          <MenuItem value="arp">ARP</MenuItem>
        </TextField>
      )}
    </SearchFilterBar>
  );
}

export const SoBuscaEBadges: S = { render: () => <Exemplo /> };
export const ComFiltroExtra: S = { render: () => <Exemplo comProduto /> };
