import { Chip, Tooltip } from '@mui/material';
import { Sparkles } from 'lucide-react';
import { semanticVar as semantic } from '../../theme/tokens';

export interface AiBadgeProps {
  /** Padrão: "Gerado por IA — revisar". */
  label?: string;
  /** Texto do tooltip (ex.: modelo e data da geração, RN-13). */
  tooltip?: string;
}

/**
 * Marca conteúdo sugerido por IA que ainda não teve aceite humano (RN-17, Épico 0.4.3).
 * Cor roxa/lilás fixa, fora da paleta de status, para nunca ser confundida com um estado normal.
 */
export function AiBadge({ label = 'Gerado por IA — revisar', tooltip }: AiBadgeProps) {
  const chip = (
    <Chip
      icon={<Sparkles size={14} />}
      label={label}
      size="small"
      variant="outlined"
      sx={{
        bgcolor: semantic.ai.bg,
        color: semantic.ai.text,
        borderColor: semantic.ai.soft,
        fontSize: '0.75rem',
        height: 24,
        '& .MuiChip-icon': { color: 'inherit', marginLeft: '8px' },
      }}
    />
  );
  return tooltip ? <Tooltip title={tooltip} arrow>{chip}</Tooltip> : chip;
}
