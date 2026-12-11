# FASE overlay for GSD Core

Portuguese-named skills delegating to GSD Core workflows, plus pt-BR
prompt fragments. Built 2026-12-11 after the spike. Shipped in fase-ai 6.0.0.

## Naming

Primary names preserve the published `fase-ai@5.1.0` package, whose
command files are `comandos/*-etapa.md` (verified from the npm tarball
file listing): `/fase-planejar-etapa`, `/fase-executar-etapa`, etc.
The `-fase` variants used on the landing page/docs
(`/fase-planejar-fase`) are shipped as alias skills, so both work.
Isaac confirmed on 2026-12-11 that `-etapa` is primary in docs; `-fase` names are documented aliases.

## How staging works (verified in spike)

- `gsd-tools capability install <path>` stores the capability in
  `~/.gsd/capabilities/fase/` and records it in `~/.gsd-capabilities.json`.
  Declarative skills/fragments install with a disclosure, no consent prompt.
- Capability skills are staged into runtime skills dirs only on a GSD Core
  (re)install, as `gsd-fase-<stem>` directories, with frontmatter
  `name: fase-<stem>` preserved.
- The wrapper therefore reinstalls core after installing the capability,
  then stages exact-name `fase-<stem>` copies. Those copies survived a
  further core reinstall in both Claude Code and OpenCode in the spike.
- `engines.gsd` is enforced at install: an out-of-range manifest is
  blocked with a clear error.
- Live model delegation was not tested (no runtime session available);
  staged content, manifest validation, ledger, loop rendering
  (`loop render-hooks plan:pre` shows the fase contribution active)
  were verified.

## Layout

- `mapping.json` — source of truth: legacy name -> GSD skill, pt-BR description
- `capability.json` — capability manifest (42 skills: 34 legacy + 8 aliases)
- `skills/fase-*/SKILL.md` — generated delegation skills
- `fragments/*-pt-br.md` — pt-BR contributions at discuss/plan/execute/verify pre
- `bin/fase-ai.mjs` — wrapper installer (`--claude` default, `--opencode`, `--both`, `--dry-run`)
