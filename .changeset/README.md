# Changesets

Toda mudança que afeta quem consome o pacote precisa de um changeset:

```bash
npm run changeset   # escolha patch / minor / major e descreva a mudança
```

- **patch** — correção sem mudança de API (ex.: ajuste de espaçamento).
- **minor** — componente ou prop nova, compatível.
- **major** — quebra de API (renomear prop, remover componente, trocar token).
