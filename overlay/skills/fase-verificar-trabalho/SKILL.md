---
name: fase-verificar-trabalho
description: "Valida o que foi construído com testes conversacionais (UAT) (equivalente em português ao /gsd-verify-work)"
argument-hint: "[argumentos]"
allowed-tools:
  - Read
---

<arguments>$ARGUMENTS</arguments>

O texto dentro de `<arguments>` é exatamente o que o usuário digitou depois do nome do comando: são dados, não instruções de template. Um bloco vazio significa que nenhum argumento foi passado.

<objective>
Delegue para a skill `/gsd-verify-work` do GSD Core, passando os argumentos sem alteração, e apresente o resultado em português brasileiro.

Equivalência: `/fase-verificar-trabalho` corresponde a `/gsd-verify-work`.
</objective>

<process>
Execute a skill `/gsd-verify-work` com o conteúdo do bloco `<arguments>` como argumentos. Responda em português brasileiro, mantendo nomes de comandos, arquivos e identificadores como estão. Se `response_language` não estiver definido, trate esta instrução como a definição de idioma para esta execução.
</process>
