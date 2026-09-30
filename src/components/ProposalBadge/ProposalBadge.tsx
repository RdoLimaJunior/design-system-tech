import { Chip, Tooltip } from '@mui/material';
import { TriangleAlert } from 'lucide-react';
import { semanticVar as semantic } from '../../theme/tokens';

export interface ProposalBadgeProps {
  /** "pending" = em avaliação; "conflict" = o alvo mudou desde a criação (controle otimista, RN-06). */
  variant?: 'pending' | 'conflict';
  tooltip?: string;
}

const labels = {
  pending: 'PROPOSTA — ainda não validada',
  conflict: 'Conflito — o alvo desta Proposta mudou',
};

/** Sinaliza, em toda tela que exibe o item, uma Proposta não aprovada (RN-06 / princípio 7). */
export function ProposalBadge({ variant = 'pending', tooltip }: ProposalBadgeProps) {
  const chip = (
    <Chip
      icon={<TriangleAlert size={14} />}
      label={labels[variant]}
      size="small"
      variant={variant === 'conflict' ? 'filled' : 'outlined'}
      sx={{
        bgcolor: variant === 'conflict' ? semantic.proposal.soft : semantic.proposal.bg,
        color: semantic.proposal.text,
        borderColor: semantic.proposal.soft,
        fontSize: '0.75rem',
        height: 24,
        '& .MuiChip-icon': { color: 'inherit', marginLeft: '8px' },
      }}
    />
  );
  return tooltip ? <Tooltip title={tooltip} arrow>{chip}</Tooltip> : chip;
}
