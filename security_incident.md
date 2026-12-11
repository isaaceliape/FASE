---
type: note
title: "\U0001F510 INCIDENTE DE SEGURANÇA - Credenciais Expostas"
---

# 🔐 INCIDENTE DE SEGURANÇA - Credenciais Expostas

## Data do Incidente
01 de Abril de 2026

## Resumo
Credenciais do Google OAuth (Client ID e Client Secret) foram expostas em:
1. Logs de desenvolvimento (`.next/dev/logs/next-development.log`)
2. Documentação (`VERCEL_ENV_INSTRUCTIONS.md`)

## Credenciais Comprometidas
> ⚠️ Valores redigidos por segurança — consulte o gerenciador de segredos ou os logs originais do incidente.
- **Google Client ID:** `[REDACTED — ver Vercel / Google Cloud Console]`
- **Google Client Secret:** `[REDACTED — rotacionado]`
- **NextAuth Secret:** `[REDACTED — rotacionado]`

## Ações Imediatas Realizadas
- [x] Log file deletado (`.next/dev/logs/next-development.log`)
- [x] `.gitignore` atualizado para ignorar explicitamente `.next/dev/logs/`
- [x] `VERCEL_ENV_INSTRUCTIONS.md` atualizado com placeholders
- [x] Este documento criado para documentar o incidente

## Ações Necessárias (CRÍTICO)

### 1. Rotacionar Credenciais do Google OAuth
1. Acesse: https://console.cloud.google.com/apis/credentials
2. Delete as credenciais OAuth 2.0 comprometidas
3. Crie NOVAS credenciais OAuth 2.0
4. Atualize no Vercel:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`

### 2. Gerar Novo NextAuth Secret
```bash
# Gerar novo secret
openssl rand -base64 32
```
Atualize no Vercel:
- `NEXTAUTH_SECRET`

### 3. Atualizar Google Cloud Console
Com as novas credenciais, atualize:
- Authorized redirect URIs: `https://barradas.vercel.app/api/auth/callback/google`
- Authorized JavaScript origins: `https://barradas.vercel.app`

### 4. Redeploy
Após atualizar as variáveis no Vercel:
```bash
vercel --prod
```

## Prevenção Futura

### Logging
- Nunca fazer log de `process.env` contendo secrets
- Nunca fazer log de objetos de configuração do OAuth
- Usar variáveis de ambiente apenas no lado do servidor
- Considerar usar biblioteca como `redact-pino` para logs em produção

### Git
- `.gitignore` já inclui `.next/` e `.env*`
- Logs de desenvolvimento agora explicitamente ignorados
- Nunca commitar arquivos `.env` ou documentação com secrets reais

### Code Review
- Revisar PRs procurando por:
  - `console.log(process.env`
  - `console.log(` com objetos de configuração
  - Secrets em strings hardcoded

## Verificação de Segurança

Após rotacionar as credenciais, verificar:
```bash
# Buscar por secrets no código
grep -r "GOCSPX" . --exclude="*.md" --exclude-dir=".git"
grep -r "643278183242-cgdaa" . --exclude="*.md" --exclude-dir=".git"
```

## Contato
Em caso de dúvidas sobre este incidente, consultar a documentação de segurança do projeto.
