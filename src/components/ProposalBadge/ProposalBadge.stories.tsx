import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProposalBadge } from './ProposalBadge';

const meta: Meta<typeof ProposalBadge> = {
  title: 'Governança/ProposalBadge',
  component: ProposalBadge,
  argTypes: { variant: { control: 'inline-radio', options: ['pending', 'conflict'] } },
};
export default meta;
type S = StoryObj<typeof ProposalBadge>;

/** RN-06: aparece em toda tela que exibe o item enquanto a Proposta está em avaliação. */
export const EmAvaliacao: S = { args: { variant: 'pending' } };
/** RN-06 (controle otimista): outra Proposta foi aprovada antes sobre o mesmo alvo. */
export const Conflito: S = { args: { variant: 'conflict', tooltip: 'Reavalie antes de aprovar' } };
