---
type: note
title: Getting Started
---

# Getting Started
## Instalar Bun

Se você não tem Bun instalado:

```bash
curl -fsSL https://bun.sh/install | bash   # macOS/Linux
npm install -g bun                         # npm
```

## Instalar dependências

```bash
bun install
```

## Rodar desenvolvimento

```bash
bun run dev
# ou
bun run barradas
```

## Build e produção

```bash
bun run build
bun run start
```

## Testes

```bash
bun run test                   # Vitest unit tests
bun run test:ui                # Vitest with UI
bun run test:coverage          # Tests with coverage
bun run test:e2e               # Playwright E2E tests
bun run test:e2e:ui            # E2E tests with UI
```

## Scripts de seed

```bash
bun run seed:exercicios        # Seed de exercícios
bun run seed:faq               # Seed de FAQ
bun run seed:alunos            # Seed de alunos mock
bun run db:init                # Inicializar banco de dados
```

## Comandos nativos do Bun

### Instalar pacotes
```bash
bun add <package>              # Instalar dependência
bun add -d <package>           # Instalar dependência de dev
bun remove <package>           # Remover dependência
```

### Rodar scripts
```bash
bun run <script>               # Rodar script do package.json
bun <file>                     # Rodar arquivo JavaScript/TypeScript
```

### Testes nativos (Bun)
```bash
bun test                       # Rodar testes com Bun
bun test --coverage            # Testes com coverage
```

## Vantagens do Bun

- 🚀 **4x mais rápido** que npm/yarn
- 📦 **Instalação instantânea** de pacotes
- 🔧 **Nativo TypeScript** - sem necessidade de tsx/ts-node
- 🧪 **Runner de testes** builtin
- 📝 **Package manager** builtin
- ⚡ **Runtime JavaScript** ultra-rápido
