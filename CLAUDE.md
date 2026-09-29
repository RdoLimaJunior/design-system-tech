# CLAUDE.md — Portfolio Design System

Pacote `@portfolio/design-system`: componentes React sobre **MUI 7** com temas por produto. Tema atual: **tearis** (usado pela Vitrine Virtual Portfolio). O Storybook é o playbook do time.

**Propriedade:** Grupo Portfolio ([grupoportfolio.com.br](https://grupoportfolio.com.br)).

## Stack
- React 19 + TypeScript strict · MUI 7 + Emotion · lucide-react (ícones) · @fontsource (Manrope + Inter)
- Vite (modo biblioteca) + vite-plugin-dts · Storybook 10 · ESLint · Changesets

## Comandos
- `npm run dev` — Storybook em http://localhost:6006
- `npm run build` — typecheck + build do pacote em `dist/`
- `npm run lint` · `npm run typecheck` · `npm run build-storybook`
- `npm run changeset` — registrar mudança pública (patch/minor/major)

## Estrutura
```
src/
  theme/tokens.ts              ← ÚNICA fonte de cores, fontes, raios, gradientes
  theme/theme.ts               ← createTheme por produto (themes.tearis)
  theme/DesignSystemProvider   ← ThemeProvider + CssBaseline
  fonts.ts                     ← entrada "@portfolio/design-system/fonts"
  components/<Nome>/<Nome>.tsx + <Nome>.stories.tsx
  index.ts                     ← toda exportação pública passa por aqui
  docs/                        ← Introdução (MDX) e Fundamentos (tokens)
```

## Regras (obrigatórias)
1. **Sem cor literal fora de `src/theme/`.** Use tokens (`brand`, `neutral`, `statusColors`, `semantic`, `fileTypeColors`) ou cores do tema (`primary.main`, `text.secondary`). O ESLint bloqueia hex solto.
2. **Todo componente tem story** com os casos reais de uso, em português, no grupo certo: `Fundamentos/`, `Estrutura/` ou `Governança/`.
3. **Componentes são agnósticos de rota e de dados.** Nada de react-router, fetch ou React Query aqui. Navegação entra por callback (ver `Sidebar.onNavigate`).
4. **Exportar tudo por `src/index.ts`**, com o tipo das props (`export { X, type XProps }`).
5. **Props e textos de UI em português**; nomes de componentes/props em inglês.
6. **Mudou API pública → changeset.** Renomear/remover prop ou token é `major`.
7. Antes de terminar: `npm run lint && npm run build && npm run build-storybook` sem erro.

## Componentes que materializam regras de negócio da Vitrine
| Componente | Regra |
|---|---|
| `StatusBadge` | RN-07 — statusMapeamento e statusEntrega sempre em badges separados |
| `ProposalBadge` | RN-06 — Proposta em avaliação / conflito (controle otimista) |
| `AiBadge` | RN-17 — conteúdo de IA sem aceite humano; roxo fixo, fora da paleta de status |
| `ProvisionalMark` | RN-09 (maturidade não avaliada) e RN-03 (valor via Bridge) |
| `PendingChangesBar` | RN-10 — dirty state + commit consciente + aviso ao fechar a aba |
| `ConfirmationModal` | Exclusão é lógica (RN-18) — o texto deve deixar isso claro |

## Próximos componentes (backlog do DS)
- `DataTable` sobre **MUI X Data Grid Pro** (licença paga — chave via variável de ambiente da aplicação, nunca no código): edição inline, árvore M.P.S, colunas fixas/redimensionáveis.
- `Kanban` (dnd-kit), `FormField` (React Hook Form + Zod), tema **ECharts** a partir dos tokens, `NotificationCenter`.

## Origem
Tema e componentes base vieram do protótipo do Tearis (`company-manager-pro`), generalizados: sem rotas fixas, sem cores soltas, sem logo do Tearis (cada produto passa a sua).
