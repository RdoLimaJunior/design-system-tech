import type { Meta, StoryObj } from '@storybook/react-vite';
import { AiBadge } from './AiBadge';

const meta: Meta<typeof AiBadge> = { title: 'Governança/AiBadge', component: AiBadge };
export default meta;
type S = StoryObj<typeof AiBadge>;

/** RN-17: toda sugestão de IA fica marcada até um humano aceitar. */
export const Padrao: S = {};
export const ComOrigem: S = { args: { tooltip: 'Sugerido por Claude em 23/09/2026 — aguardando revisão' } };
