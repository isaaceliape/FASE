---
type: note
title: "\U0001F4DA Guia de Acesso - Admin Dashboard"
---

# 📚 Guia de Acesso - Admin Dashboard

## 🔐 Credenciais de Teste

### Alunos Mock (10 perfis variados)

| Usuário | Senha | Nome | Biotipo | Objetivo |
|---------|-------|------|---------|----------|
| `carlos_emagrecimento` | `Barradas2026!` | Carlos Eduardo Silva | Endomorfo | Emagrecimento |
| `ana_hipertrofia` | `Barradas2026!` | Ana Carolina Santos | Mesomorfo | Hipertrofia |
| `rodrigo_resistencia` | `Barradas2026!` | Rodrigo Oliveira | Ectomorfo | Resistência |
| `fernanda_gluteos` | `Barradas2026!` | Fernanda Costa | Ginoide | Glúteos |
| `bruno_forca` | `Barradas2026!` | Bruno Henrique Alves | Mesomorfo | Força |
| `juliana_emagrecimento` | `Barradas2026!` | Juliana Ferreira | Androide | Emagrecimento |
| `lucas_calistenia` | `Barradas2026!` | Lucas Gabriel Pereira | Ectomorfo | Calistenia |
| `patricia_saude` | `Barradas2026!` | Patricia Mendes Rocha | Endomorfo | Saúde |
| `gabriel_atleta` | `Barradas2026!` | Gabriel Souza Lima | Mesomorfo | Performance |
| `camila_definicao` | `Barradas2026!` | Camila Rodrigues Nunes | Mesomorfo | Definição |

---

## 🚀 Como Acessar

### 1. Iniciar o Servidor de Desenvolvimento

```bash
# Em uma sessão tmux ou terminal
node scripts/start-dev.js
```

O servidor estará disponível em: **http://localhost:3000**

---

### 2. Acessar a Página de Login

1. Abra o navegador e acesse: `http://localhost:3000/login`
2. Ou clique em **"Login"** no header do site

---

### 3. Fazer Login

1. Digite o **usuário** (ex: `carlos_emagrecimento`)
2. Digite a **senha**: `Barradas2026!`
3. Clique em **"Entrar"**

---

### 4. Acessar Dashboard do Aluno

Após o login, você será redirecionado automaticamente para:
- **Dashboard do Aluno**: `http://localhost:3000/dashboard`

Onde você pode visualizar:
- ✅ Próximos treinos
- 📊 Histórico de sessões
- 🎯 Metas e progresso
- 🏆 Badges conquistados
- 📅 Adesão aos treinos

---

## 📊 Perfil de Cada Aluno

### 🔴 Foco em Emagrecimento

**Carlos Eduardo Silva** (`carlos_emagrecimento`)
- Biotipo: Endomorfo
- Peso: 95kg → 80kg (meta)
- Metas: 45min de treino, 20 sessões/mês
- Ideal para testar: programas de emagrecimento e HIIT

**Juliana Ferreira** (`juliana_emagrecimento`)
- Biotipo: Androide
- Peso: 78kg → 65kg (meta)
- Status: TRIAL (período de teste)
- Metas: 30min de treino, 12 sessões/mês
- Ideal para testar: programas pós-parto e recondicionamento

---

### 💪 Foco em Hipertrofia

**Ana Carolina Santos** (`ana_hipertrofia`)
- Biotipo: Mesomorfo
- Peso: 62kg → 68kg (meta)
- Metas: Agachar 60kg, 24 sessões/mês
- Ideal para testar: programas de ganho de massa

---

### 🏋️ Foco em Força

**Bruno Henrique Alves** (`bruno_forca`)
- Biotipo: Mesomorfo
- Peso: 88kg → 90kg (meta)
- Metas: Supino 140kg, Terra 200kg
- Ideal para testar: programas de powerlifting e força máxima

---

### 🏃 Foco em Resistência

**Rodrigo Oliveira** (`rodrigo_resistencia`)
- Biotipo: Ectomorfo
- Peso: 72kg → 75kg (meta)
- Metas: 60min de treino, 16 sessões/mês
- Ideal para testar: programas de condicionamento cardiovascular

---

### 🍑 Foco em Glúteos e Pernas

**Fernanda Costa** (`fernanda_gluteos`)
- Biotipo: Ginoide
- Peso: 68kg → 70kg (meta)
- Metas: Leg press 100kg, 20 sessões/mês
- Ideal para testar: programas de fortalecimento inferior

---

### 🤸 Foco em Calistenia

**Lucas Gabriel Pereira** (`lucas_calistenia`)
- Biotipo: Ectomorfo
- Peso: 70kg → 72kg (meta)
- Metas: 1ª barra livre, 20 sessões/mês
- Ideal para testar: treinos de controle corporal

---

### 🧘 Foco em Saúde e Mobilidade

**Patricia Mendes Rocha** (`patricia_saude`)
- Biotipo: Endomorfo
- Peso: 82kg → 72kg (meta)
- Metas: 40min de treino, 16 sessões/mês
- Ideal para testar: programas de qualidade de vida e mobilidade

---

### 🏆 Foco em Performance Atlética

**Gabriel Souza Lima** (`gabriel_atleta`)
- Biotipo: Mesomorfo
- Peso: 80kg → 82kg (meta)
- Metas: Desenvolvimento 120kg, 28 sessões/mês
- Ideal para testar: programas de alta performance

---

### 📐 Foco em Definição Muscular

**Camila Rodrigues Nunes** (`camila_definicao`)
- Biotipo: Mesomorfo
- Peso: 65kg → 63kg (meta)
- Status: PENDENTE (aguardando início)
- Metas: 50min de treino, 20 sessões/mês
- Ideal para testar: programas de definição e redução de BF%

---

## 🧪 Casos de Teste Sugeridos

### Testar Dashboard do Aluno
```
1. Login com `ana_hipertrofia`
2. Acessar /dashboard
3. Verificar treinos, metas e histórico
```

### Testar Diferentes Status
```
- ATIVO: `carlos_emagrecimento` (acesso completo)
- TRIAL: `juliana_emagrecimento` (período de teste)
- PENDENTE: `camila_definicao` (aguardando início)
```

### Testar Diferentes Biotipos
```
- Endomorfo: `carlos_emagrecimento`, `patricia_saude`
- Mesomorfo: `ana_hipertrofia`, `bruno_forca`, `gabriel_atleta`, `camila_definicao`
- Ectomorfo: `rodrigo_resistencia`, `lucas_calistenia`
- Ginoide: `fernanda_gluteos`
- Androide: `juliana_emagrecimento`
```

---

## 📝 Scripts Úteis

### Gerar Treinos Mock para os Alunos
```bash
# Cria sessões de treino dos últimos 30 dias (precisa converter para PostgreSQL)
# node scripts/seed-treinos-mock.js
```

### Criar 10 Alunos Mock
```bash
# Cria 10 alunos com diferentes biotipos e objetivos
npm run seed:alunos
# ou
node scripts/seed-alunos-mock.js
```

### Reinicializar Schema do Banco
```bash
# Cria todas as tabelas e índices
npm run db:init
# ou
node scripts/init-postgres.js
```

---

## ⚠️ Importante

- **Senha padrão**: Todos os alunos usam a senha `Barradas2026!`
- **Ambiente**: Dados criados no PostgreSQL (Neon)
- **Produção**: Estes seeds são seguros - use credenciais reais em produção

---

## 🆘 Problemas Comuns

### "Usuário não encontrado"
Verifique se o script `seed-alunos-mock.js` foi executado:
```bash
node scripts/seed-alunos-mock.js
```

### "Senha inválida"
A senha padrão é: `Barradas2026!` (case-sensitive)

### "Servidor não responde"
Certifique-se que o dev server está rodando:
```bash
node scripts/start-dev.js
```

---

**Última atualização**: Março 2026
**Versão**: 1.0
