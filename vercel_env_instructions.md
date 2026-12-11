---
type: note
title: "\U0001F527 Configurar Variáveis de Ambiente no Vercel"
---

# 🔧 Configurar Variáveis de Ambiente no Vercel

## ⚠️ AÇÃO NECESSÁRIA - Login com Google não funciona sem isso

O erro "Server error - There is a problem with the server configuration" ocorre porque as variáveis de ambiente do Google OAuth não estão configuradas no Vercel.

## 🔐 SEGURANÇA - Credenciais Rotacionadas

**IMPORTANTE:** As credenciais do Google OAuth foram expostas acidentalmente em logs de desenvolvimento e neste arquivo.
**AÇÃO NECESSÁRIA:** Rotacione as credenciais no Google Cloud Console antes de usar em produção.

1. Acesse: https://console.cloud.google.com/apis/credentials
2. Delete as credenciais OAuth antigas
3. Crie novas credenciais OAuth 2.0
4. Atualize as variáveis abaixo com os NOVOS valores

## 📋 Como Adicionar as Variáveis

### Opção 1: Dashboard do Vercel (RECOMENDADO)

1. **Acesse o projeto no Vercel:**
   https://vercel.com/isaaceliapes-projects/barradas/settings/environment-variables

2. **Adicione cada variável abaixo** (clique em "Add New" para cada uma):

   | Nome | Valor | Environments |
   |------|-------|--------------|
   | `GOOGLE_CLIENT_ID` | `[NOVO_CLIENT_ID_DO_GOOGLE]` | Production |
   | `GOOGLE_CLIENT_SECRET` | `[NOVO_CLIENT_SECRET_DO_GOOGLE]` | Production |
   | `NEXTAUTH_URL` | `https://barradas.vercel.app` | Production |
   | `NEXTAUTH_SECRET` | `[GERAR_NOVO_SECRET]` | Production |

3. **Após adicionar todas, faça um novo deploy:**
   - Vá em "Deployments"
   - Clique nos 3 pontinhos do último deploy
   - Selecione "Redeploy"
   - Ou faça push de qualquer commit para trigger automático

### Opção 2: Vercel CLI (Alternativa)

Se você tem acesso total à CLI, execute:

```bash
# Adicionar cada variável (SUBSTITUA PELOS NOVOS VALORES)
vercel env add GOOGLE_CLIENT_ID "[NOVO_CLIENT_ID]" production
vercel env add GOOGLE_CLIENT_SECRET "[NOVO_CLIENT_SECRET]" production
vercel env add NEXTAUTH_URL "https://barradas.vercel.app" production
vercel env add NEXTAUTH_SECRET "[NOVO_SECRET]" production

# Redeploy para aplicar
vercel --prod
```

## ✅ Testar

Após adicionar as variáveis e redeploy:

1. Acesse: https://barradas.vercel.app/login
2. Clique em "Entrar com Google"
3. Login deve funcionar!

## 🔍 Verificar se Funcionou

No Vercel Dashboard:
1. Vá em "Deployments"
2. Clique no deployment mais recente
3. Em "Functions", verifique se as variáveis estão listadas
4. Teste o login com Google

## ⚠️ Importante

- **Production only**: Estas variáveis devem estar marcadas apenas para "Production"
- **Não faça commit** do `.env.local` ou secrets no Git
- **NEXTAUTH_URL** deve ser exatamente `https://barradas.vercel.app` (sem trailing slash)

## 📞 Suporte

Se ainda tiver erro após configurar:

1. Verifique os logs no Vercel: https://vercel.com/isaaceliapes-projects/barradas/logs
2. Confira se o redirect URI no Google Cloud Console está correto:
   - `https://barradas.vercel.app/api/auth/callback/google`
3. Verifique se o JavaScript origin está configurado:
   - `https://barradas.vercel.app`
