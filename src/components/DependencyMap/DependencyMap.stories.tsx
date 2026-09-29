import type { Meta, StoryObj } from '@storybook/react-vite';
import { DependencyMap, type DependencyMapEdge, type DependencyMapLane, type DependencyMapNode } from './DependencyMap';

const meta: Meta<typeof DependencyMap> = {
  title: 'Estrutura/DependencyMap',
  component: DependencyMap,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Mapa de dependências em raias (ex.: a Trilha Contínua da metodologia). As setas saem das ligações: Forte (sólida), Fraca (tracejada), Externa (pontilhada), Proposta (âmbar). Clique num card para isolar o que ele recebe e entrega; Esc ou "Mostrar tudo" volta.',
      },
    },
  },
};
export default meta;

const lanes: DependencyMapLane[] = [
  { id: 'ext', label: 'Entradas externas' },
  { id: 'ini', label: '1. Iniciação' },
  { id: 'dia', label: '2. Diagnóstico' },
  { id: 'est', label: '3. Estruturação' },
];

const nodes: DependencyMapNode[] = [
  { id: 'x1', laneId: 'ext', caption: 'Entrada externa', title: 'Proposta comercial', ghost: true },
  { id: 'A01', laneId: 'ini', caption: 'A01', title: 'Alinhamento inicial do projeto', tags: ['Should', 'Genérico'] },
  { id: 'A03', laneId: 'ini', caption: 'A03', title: 'Cronograma do projeto', tags: ['Should', 'Feature'] },
  { id: 'A04', laneId: 'ini', caption: 'A04', title: 'Arquitetura de processos', badge: 'MVP', highlight: true, tags: ['Must', 'Feature'] },
  { id: 'A05', laneId: 'dia', caption: 'A05', title: 'Diagrama de escopo', badge: 'MVP', highlight: true, tags: ['Must', 'Feature'] },
  { id: 'A06', laneId: 'dia', caption: 'A06', title: 'Fluxo AS IS', badge: 'MVP', highlight: true, tags: ['Must', 'Feature'] },
  { id: 'A07', laneId: 'dia', caption: 'A07', title: 'Oportunidades de melhoria', badge: 'MVP', highlight: true, tags: ['Must', 'Feature'] },
  { id: 'A08', laneId: 'est', caption: 'A08', title: 'Fluxo TO BE', tags: ['Must', 'Feature'] },
  { id: 'A09', laneId: 'est', caption: 'A09', title: 'Plano de Implementação', tags: ['Must', 'Feature'] },
  { id: 'A10', laneId: 'est', caption: 'A10', title: 'Mapa de Indicadores', tags: ['Should', 'Feature'] },
  { id: 'A11', laneId: 'est', caption: 'A11', title: 'Matriz RACI', tags: ['Must', 'Feature'] },
  { id: 'A12', laneId: 'est', caption: 'A12', title: 'Normativo (PL / PGP / POP)', tags: ['Should', 'Genérico'] },
];

const edges: DependencyMapEdge[] = [
  { id: 'e1', from: 'x1', to: 'A01', kind: 'external', label: 'Proposta comercial' },
  { id: 'e2', from: 'A01', to: 'A03', kind: 'strong', label: 'Escopo e prazos' },
  { id: 'e3', from: 'A04', to: 'A05', kind: 'strong', label: 'Processos do escopo' },
  { id: 'e4', from: 'A05', to: 'A06', kind: 'strong', label: 'Processo delimitado' },
  { id: 'e5', from: 'A06', to: 'A07', kind: 'strong', label: 'Problemas do AS IS' },
  { id: 'e6', from: 'A07', to: 'A08', kind: 'strong', label: 'Melhorias priorizadas' },
  { id: 'e7', from: 'A08', to: 'A09', kind: 'strong', label: 'Mudanças do TO BE' },
  { id: 'e8', from: 'A04', to: 'A11', kind: 'weak', label: 'Papéis dos processos' },
  { id: 'e9', from: 'A08', to: 'A12', kind: 'weak', proposed: true, label: 'Fluxo para normatizar' },
  { id: 'e10', from: 'A05', to: 'A10', kind: 'weak', label: 'Objetivos do processo' },
];

export const Completo: StoryObj<typeof DependencyMap> = {
  args: { lanes, nodes, edges, ariaLabel: 'Mapa da trilha' },
};

export const ComFoco: StoryObj<typeof DependencyMap> = {
  name: 'Com foco num card',
  args: { lanes, nodes, edges, ariaLabel: 'Mapa da trilha', selectedId: 'A05' },
};

export const RaiaVazia: StoryObj<typeof DependencyMap> = {
  name: 'Raia vazia',
  args: { lanes: [...lanes, { id: 'enc', label: '5. Encerramento' }], nodes, edges, ariaLabel: 'Mapa da trilha', columns: 3 },
};
