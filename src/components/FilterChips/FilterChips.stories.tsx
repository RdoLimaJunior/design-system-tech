import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { FilterChips } from './FilterChips';

const meta: Meta<typeof FilterChips> = {
  title: 'Estrutura/FilterChips',
  component: FilterChips,
  parameters: {
    docs: {
      description: {
        component: 'Filtro rápido de seleção única com contagem (ex.: prioridade, construção). Cada chip é um botão com `aria-pressed`.',
      },
    },
  },
};
export default meta;

const opcoes = [
  { value: 'todos', label: 'Todos', count: 16 },
  { value: 'mvp', label: 'No MVP', count: 4 },
  { value: 'must', label: 'Must', count: 8 },
  { value: 'feature', label: 'Feature', count: 10 },
  { value: 'generico', label: 'Genérico', count: 6 },
];

function ComContagem() {
  const [valor, setValor] = useState('todos');
  return <FilterChips ariaLabel="Filtrar artefatos" options={opcoes} value={valor} onChange={setValor} />;
}

function Periodo() {
  const [valor, setValor] = useState('a');
  return (
    <FilterChips
      ariaLabel="Período"
      options={[
        { value: 'a', label: 'Esta semana' },
        { value: 'b', label: 'Este mês' },
      ]}
      value={valor}
      onChange={setValor}
    />
  );
}

export const Padrao: StoryObj = {
  name: 'Padrão',
  render: () => <ComContagem />,
};

export const SemContagem: StoryObj = {
  name: 'Sem contagem',
  render: () => <Periodo />,
};
