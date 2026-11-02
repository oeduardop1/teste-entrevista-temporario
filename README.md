# Agenda Clínica

> **Repositório temporário de teste**, criado apenas para uma entrevista técnica.
> O projeto e todos os dados são fictícios. Ele será apagado ou tornado privado depois da entrevista.

Backoffice de uma clínica: agenda de atendimentos, cobrança pelo Stripe (Checkout embutido) e resumo mensal para o financeiro.

## Rodando localmente

```bash
pnpm install
cp .env.example .env.local   # preencha com as chaves de teste do Stripe
pnpm dev
```

O login é simulado: o cookie `demo_role` define o papel (`reception`, `finance` ou `admin`).

## Scripts

- `pnpm dev`: servidor de desenvolvimento
- `pnpm test`: testes (Vitest)
- `pnpm typecheck`: checagem de tipos
