import { Box } from '@mui/material';

export interface GpIconProps {
  /** Lado em px (ou unidade CSS). Padrão: 24. */
  size?: number | string;
  /** Texto alternativo. Sem ele, o ícone é decorativo (aria-hidden). */
  title?: string;
}

/**
 * Ícone do Grupo Portfolio como máscara CSS: a forma vem do PNG e a cor do texto em volta (currentColor),
 * então o mesmo arquivo serve em fundo claro (azul da marca) e na sidebar (branco).
 * Mesma assinatura de tamanho dos ícones lucide: pode ser usado em `SidebarItem.icon`.
 */
export function createGpIcon(displayName: string, src: string) {
  const mask = `url("${src}") center / contain no-repeat`;
  function GpIcon({ size = 24, title }: GpIconProps) {
    return (
      <Box
        component="span"
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        sx={{ display: 'inline-block', flexShrink: 0, width: size, height: size, bgcolor: 'currentColor', mask, WebkitMask: mask }}
      />
    );
  }
  GpIcon.displayName = displayName;
  return GpIcon;
}
