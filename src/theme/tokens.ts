/**
 * Tokens de design — tema "tearis".
 * Origem: theme.ts do Tearis (company-manager-pro), identidade adotada pela Vitrine na v4.0 do plano.
 * Regra: nenhum componente usa cor/tamanho literal — sempre um token daqui ou do tema MUI.
 */

/** Cores da marca (degradê do logo e da sidebar). */
export const brand = {
  tealDark: '#29847e',
  tealLight: '#3ea190',
  navy: '#00394D',
  celeste: '#3292D0',
  graphite: '#283032',
  white: '#f4f4f5',
} as const;

/** Escala do azul profundo, do mais claro ao mais escuro. */
export const blueScale = {
  50: '#B2EBFF',
  100: '#66D7FF',
  200: '#1AC3FF',
  300: '#0097CC',
  400: '#005E80',
  500: '#00394D',
  600: '#00131A',
} as const;

/** Cores funcionais de status: text (texto/ícone), soft (borda), bg (fundo). */
export const statusColors = {
  success: { text: '#2E7D32', soft: '#B9F8CF', bg: '#DCFCE7' },
  warning: { text: '#92400E', soft: '#FFEDD4', bg: '#FEF9C2' },
  error: { text: '#FB2C36', soft: '#FFD4D4', bg: '#FFE2E2' },
  info: { text: '#1447E6', soft: '#BEDBFF', bg: '#DBEAFE' },
} as const;

export const neutral = {
  0: '#FFFFFF',
  50: '#F9FAFB',
  100: '#F3F4F6',
  150: '#ECEEF2',
  200: '#E5E7EB',
  300: '#CBD5E1',
  400: '#99A1AF',
  500: '#717182',
  700: '#4A5565',
  950: '#030213',
} as const;

/**
 * Cores semânticas do domínio (plano da Vitrine).
 * - ai: badge de conteúdo gerado por IA (RN-17). Deliberadamente fora da paleta de status.
 * - proposal: Proposta ainda não validada (RN-06).
 * - provisional: valor provisório — maturidade não avaliada (RN-09) ou Bridge (RN-03).
 */
export const semantic = {
  ai: { text: '#6D28D9', soft: '#DDD6FE', bg: '#F5F3FF' },
  proposal: statusColors.warning,
  provisional: { text: neutral[700], soft: neutral[300], bg: neutral[100] },
} as const;

/** Ícones de exportação mantêm as cores reconhecíveis dos formatos. */
export const fileTypeColors = {
  pdf: '#DC2626',
  excel: '#16A34A',
} as const;

export const typography = {
  /** Primária: títulos, botões e navegação. */
  headingFont: '"Manrope", "Inter", "Helvetica", "Arial", sans-serif',
  /** Secundária: corpo de texto, tabelas, listas. */
  bodyFont: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
} as const;

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  pill: 999,
} as const;

export const layout = {
  /** Em rem, para acompanhar o zoom de texto (acessibilidade). */
  sidebarCollapsed: '5rem',
  sidebarExpanded: '16rem',
} as const;

/**
 * Tamanhos das telas (px), para nenhuma aplicação usar número solto (regra "sem tamanho literal").
 * `content` = largura de leitura de cards e formulários; `field` = largura mínima de campos de filtro.
 */
export const sizes = {
  icon: { sm: 16, md: 18, lg: 22, xl: 28 },
  content: { narrow: 440, medium: 560, wide: 720 },
  field: { sm: 220, md: 240, lg: 280 },
  /** Altura de placeholders de carregamento (Skeleton). */
  placeholder: { line: 48, sm: 120, md: 200, lg: 320 },
  border: { regular: 1, emphasis: 2 },
  /** Geometria mínima do DependencyMap (card, corredores, raias, rótulo); o mapa cresce para ocupar a largura disponível. */
  map: { nodeWidth: 180, nodeHeight: 100, columnGap: 56, rowGap: 56, laneHeader: 32, laneGap: 16, spread: 6, labelFont: 11 },
} as const;

/** Superfícies do tema "vitrine": fundo claro; a marca só onde comunica (ação principal, seleção, status). */
export const surfaces = {
  canvas: neutral[50],
  /** Fundo do item ativo da sidebar clara: o verde-azulado da marca a 10%. */
  tealTint: '#E9F3F2',
} as const;

/** Cores da sidebar por tom: "brand" (degradê escuro do Tearis) e "light" (Vitrine). */
export const sidebarTones = {
  brand: {
    text: 'rgba(255,255,255,0.85)',
    hoverText: neutral[0],
    activeBg: neutral[0],
    activeText: 'primary.main',
    hoverBg: 'rgba(255,255,255,0.1)',
    section: 'rgba(255,255,255,0.6)',
    separator: 'rgba(255,255,255,0.15)',
    userBorder: 'rgba(255,255,255,0.1)',
    userBg: 'rgba(0,0,0,0.1)',
    avatarBorder: 'rgba(255,255,255,0.5)',
    name: neutral[0],
    email: 'rgba(255,255,255,0.7)',
    logout: 'rgba(255,255,255,0.7)',
    logoutHover: neutral[0],
    logoutHoverBg: 'rgba(239,68,68,0.2)',
  },
  light: {
    text: 'var(--ds-n-700)',
    hoverText: 'text.primary',
    activeBg: 'var(--ds-teal-tint)',
    activeText: 'primary.main',
    hoverBg: 'var(--ds-n-100)',
    section: 'var(--ds-n-500)',
    separator: 'var(--ds-n-200)',
    userBorder: 'var(--ds-n-200)',
    userBg: 'var(--ds-n-50)',
    avatarBorder: 'var(--ds-n-200)',
    name: 'text.primary',
    email: 'var(--ds-n-500)',
    logout: 'var(--ds-n-500)',
    logoutHover: 'error.main',
    logoutHoverBg: 'var(--ds-error-bg)',
  },
} as const;

/** Degradê da sidebar (navy → teal claro). */
export const gradients = {
  sidebar: `linear-gradient(180deg, ${brand.navy} 0%, ${brand.tealLight} 100%)`,
} as const;

export type StatusTone = keyof typeof statusColors | 'neutral';

/**
 * Modo escuro (30/09/2026): os tokens de cor que os componentes usam viram variáveis CSS (`--ds-*`) definidas em
 * `themeVars.ts` para claro e escuro. Na escala `neutral` o escuro é invertido (0 = superfície, 950 = texto forte).
 * Contrastes medidos (WCAG AA): texto 15:1, texto secundário 6,5:1, borda de campo ≥ 3:1.
 */
const scale = <T extends Record<string, unknown>>(prefix: string, obj: T) =>
  Object.fromEntries(Object.keys(obj).map((k) => [k, `var(--ds-${prefix}-${k})`])) as { [K in keyof T]: string };

export const neutralVar = scale('n', neutral);
export const statusVar = {
  success: scale('success', statusColors.success),
  warning: scale('warning', statusColors.warning),
  error: scale('error', statusColors.error),
  info: scale('info', statusColors.info),
};
export const semanticVar = {
  ai: scale('ai', semantic.ai),
  proposal: statusVar.warning,
  provisional: scale('provisional', semantic.provisional),
};
export const brandVar = { navy: 'var(--ds-navy)', celeste: 'var(--ds-celeste)', tealDark: 'var(--ds-teal)', tealTint: 'var(--ds-teal-tint)' } as const;
/** Borda de campo e de botão de contorno: 3:1 contra a superfície (WCAG 1.4.11). */
export const fieldBorderVar = 'var(--ds-field-border)';
