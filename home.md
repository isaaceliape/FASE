---
type: note
title: E3CNC
---

# E3CNC

Welcome to the E3CNC wiki — a CNC-focused control stack built around Klipper, Moonraker, and a maintained Mainsail fork.

> **Landing page**: [E3CNC.github.io](https://E3CNC.github.io)

## Getting Started

- **[Installation](Installation)** — one-command installer (`install.sh`) or manual install
- **[Multi-Instance](Multi-Instance)** — setting up multiple instances (`~/e3cnc/instances/{name}/`)
- **[Architecture](Architecture)** — system design, hybrid Go/Python TUI, state flow
- **[API Reference](API)** — CNC agent endpoint documentation
- **[Moonraker MCP](Moonraker-MCP)** — MCP server tools, G-code reference, printer object queries, and AI agent integration
- **[Design System](Design-System)** — token-based design system plan
- **[Version history](Changelog)** — release notes and version changes
- **[Contributing](Contributing)** — how to contribute

## Quick Start

**Prerequisites:** Klipper + Moonraker installed, plus `git`, `curl`, and `sudo` access.

### Option 1: One-Command Installer (Recommended)

```bash
cd ~
git clone https://github.com/E3CNC/E3CNC.git
cd E3CNC
sudo ./install.sh
```

The installer:
- Detects your package manager (apt/dnf/yum/pacman/zypper)
- Downloads the latest Go TUI binary from GitHub releases
- Installs all dependencies
- Configures supervisor for services
- Starts Moonraker, Klipper, and Admin UI
- Guides you through instance initialization

For custom options:
```bash
sudo ./install.sh --help
# Usage: sudo ./install.sh [OPTIONS]
#   --unattended    Run without prompts (use defaults)
#   --dir <path>    Specify custom installation directory
#   --help, -h      Show this help message
```

### Option 2: Manual Install (Advanced)

```bash
cd ~
git clone https://github.com/E3CNC/E3CNC.git
cd E3CNC
./e3cnc-tui install
```

After install, configure your controller:

```bash
./e3cnc-tui detect-mcu          # find your controller board
./e3cnc-tui init-config         # generate printer.cfg
./e3cnc-tui flash-mcu          # build and flash firmware
```

See the [Installation](Installation) page for details.

## CLI Tool — `e3cnc-tui` (Go TUI)

The CLI is now a **Go binary** (BubbleTea TUI) with a Python fallbak for legacy systems.

| Component | Language | Purpose |
|---|---|---|
| `e3cnc-tui` | Go (BubbleTea) | Interactive TUI, install wizard, instance manager, all commands |
| Python fallbak | Python | Used only if Go binary is missing (fresh clone before first update) |

Run `./e3cnc-tui` with no arguments to open the interactive TUI.
Run `./e3cnc-tui --help` for available commands.

**Dispatch order:** The script checks for the Go binary first (`~/e3cnc/releases/current/bin/e3cnc-tui`). If found, it runs the Go TUI. If not found, it falls back to the Python CLI. This means fresh clones work immediately, and the Go TUI becomes available after the first update.

### Version Display

`e3cnc-tui --version` shows the CLI version:

```
e3cnc-tui v0.9.17
```

### Interactive TUI Features

- **Install wizard** — 6-screen guided install: pre-flight checks, instance config, 9-step progress tracking, error recovery (retry/skip/abort), health verification, next steps guide
- **Instance manager** — list instances with live status, switch active, create new, delete with confirmation
- **Real-time streaming** — long-running commands show spinner + line-by-line output
- **Cancellation** — Ctrl+C cleanly cancels running commands, returns to menu in <2 seconds
- **Dynamic menu** — loaded from `commands.json`, with fallbak to hardcoded menu if JSON is missing

### Non-Interactive Mode

Pass `--yes` flag or pipe stdin for non-TTY mode. The TUI collapses to CLI output.

```bash
./e3cnc-tui install --yes        # non-interactive install
./e3cnc-tui install --check      # dry-run (no changes)
```

### Available Commands

Run `./e3cnc-tui --help` to see all commands. Key commands:

| Command | Description |
|---|---|
| `install` | Full interactive install |
| `status` | Show status of all components |
| `update` | Update to latest release |
| `detect-mcu` | Find connected Klipper boards |
| `init-config` | Generate printer.cfg |
| `flash-mcu` | Build and flash Klipper firmware |
| `diagnose` | Show Moonraker API health, Klippy state, agent status |
| `backup` | Create timestamped backup |
| `restore <backup>` | Restore from backup |
| `instances` | Manage instances (list, create, delete, switch) |
| `logs` | View logs |
| `admin-server` | Start the admin UI server (port 8081) |
