# @portfolio/design-system

Design System do time — componentes React sobre MUI 7, com temas por produto e Storybook como playbook.

**Propriedade:** Grupo Portfolio ([grupoportfolio.com.br](https://grupoportfolio.com.br)).
**Autoria:** Lima Júnior (UX Designer).

## Instalar num projeto

```bash
# 1. Configure o feed privado (ver .npmrc.example)
# 2. Instale o pacote e as dependências de pares
npm i @portfolio/design-system @mui/material @emotion/react @emotion/styled
```

```tsx
import '@portfolio/design-system/fonts';
import { DesignSystemProvider, AppShell, PageHeader } from '@portfolio/design-system';

export function Root() {
  return (
    <DesignSystemProvider theme="tearis">
      <App />
    </DesignSystemProvider>
  );
}
```

## Desenvolver

```bash
npm install
npm run dev              # Storybook em http://localhost:6006
npm run build            # gera dist/
```

### Testar na Vitrine sem publicar

```bash
# neste repo
npm run build && npm link
# no frontend da vitrine-portfolio
npm link @portfolio/design-system
```

## Publicar

```bash
npm run changeset          # descreva a mudança
npm run version-packages   # atualiza versão e CHANGELOG
npm run release            # build + publica no feed
```

## Regras

Ver [CLAUDE.md](./CLAUDE.md) — valem para pessoas e para o Claude Code.
