---
type: note
title: Installation
---

# Installation

E3CNC is a maintained fork of Mainsail extended with CNC-native dashboard panels, CAM metadata support, and a Moonraker CNC agent.

## Prerequisites

**Klipper** and **Moonraker** must already be installed and running.

The installer only needs `sudo` access, `git`, `curl`, and `python3` — everything else is auto-installed:

| Dependency | Why | Source |
|---|---|---|
| `sudo` | Install dependencies and configure services | Must be pre-configured |
| `git` | Clone the repo | Install manually: `sudo apt install git` |
| `curl` | Download release artifacts | Auto-installed via package manager |
| `unzip` | Extract release zips | Auto-installed via package manager |
| `zstd` | Extract compressed stack artifacts | Auto-installed via package manager |

> `bun`, `node`, and `Go` are **not** needed on the target machine — the frontend and TUI are downloaded as pre-built release binaries.

## Option 1: One-Command Installer (Recommended)

The `install.sh` script provides a complete, idempotent installation process:

```bash
cd ~
git clone https://github.com/E3CNC/E3CNC.git
cd E3CNC
sudo ./install.sh
```

### What the Installer Does

1. **Pre-flight checks** — verifies sudo access, creates backup of existing installation
2. **Port conflict detection** — checks ports 8081, 7125, 7126
3. **Dependency installation** — detects package manager (apt/dnf/yum/pacman/zypper) and installs dependencies
4. **Directory creation** — creates `~/e3cnc/{releases,instances,backups,logs}`
5. **Binary download** — fetches latest release from GitHub API and downloads `e3cnc-tui-linux-<arch>`
6. **Binary verification** — checks binary responds to `--help`, has required commands, and version is not too old
7. **Supervisor configuration** — creates `/etc/supervisor/conf.d/e3cnc.conf` with correct paths and user
8. **Service startup** — starts all services (Moonraker, Klipper, Admin UI)
9. **Health checks** — verifies services are responding (HTTP checks for Moonraker + Admin UI)
10. **Instance initialization** — runs `e3cnc-tui install` interactively to configure your first instance
11. **Supervisor path update** — updates config with actual binary paths after instance init
12. **Next steps** — prints guided next steps (browser validation, firmware flash, etc.)

### Installer Options

```bash
sudo ./install.sh --help
# Usage: sudo ./install.sh [OPTIONS]
#   --unattended    Run without prompts (use defaults)
#   --dir <path>    Specify custom installation directory
#   --help, -h      Show this help message
#
# Environment variables:
#   E3CNC_DIR        Set installation directory
#                     Default: $HOME/e3cnc (auto-updated for sudo user)
#                     Tip: Use --dir flag instead when running with sudo
```

Examples:

```bash
# Unattended install (uses defaults: instance name = "default", controller = "BTT-CB1")
sudo ./install.sh --unattended

# Custom installation directory
sudo ./install.sh --dir /opt/e3cnc

# E3CNC_DIR environment variable (must be exported BEFORE sudo)
E3CNC_DIR=/opt/e3cnc sudo -E ./install.sh
```

### After Install

1. **Open Chrome DevTools MCP** — Navigate to `http://<host-ip>:8081`
2. **Verify DRO shows correct position** — Check machine coordinates
3. **Test jog controls** — Use XY/Z feedrate sliders
4. **Run status check** — `./e3cnc-tui status`
5. **Check instance config** — `~/e3cnc/instances/default/config/printer.cfg`

## Option 2: Manual Install (Advanced)

If you prefer to run the TUI directly without the installer script:

```bash
cd ~
git clone https://github.com/E3CNC/E3CNC.git
cd E3CNC

# Download the Go binary manually
BINARY="e3cnc-tui-linux-$(uname -m | sed 's/aarch64/arm64/;s/x86_64/amd64/')"
curl -L -o /tmp/e3cnc-tui "https://github.com/E3CNC/E3CNC/releases/latest/download/$BINARY"
chmod +x /tmp/e3cnc-tui

# Run the install wizard
/tmp/e3cnc-tui install
```

> **Note:** The `./e3cnc-tui install` command no longer works directly from the repo
> because the Python fallback was removed in the Go + BubbleTea migration.
> Use `sudo ./install.sh` (Option 1) for the correct one-command install.

1. **Pre-flight dashboard** — validates 9 checks (Python version, git, curl, unzip, zstd, disk space, GitHub API, Ansible, sudo access). **All must pass** — hard block.
2. **Instance configuration** — name, Moonraker port, web port, mDNS hostname, start services toggle
3. **Execution dashboard** — real-time progress across all 9 install phases with timing and status indicators
4. **Error recovery** — if a step fails, offers retry, skip (optional steps), or abort with rollback
5. **Verification dashboard** — 7 health checks (Moonraker API, Moonraker service, Klippy, CNC agent, frontend, journal, Klipper)
6. **Next steps** — guided path: detect MCU → generate config → flash firmware → edit printer.cfg → restart Klipper

For non-interactive installs:

```bash
./e3cnc-tui install --yes --name cnc_2    # unattended install
./e3cnc-tui install --check               # dry-run only
```

## Post-Install Workflow

```bash
# 1. Find your controller board
e3cnc-tui detect-mcu

# 2. Generate printer.cfg with detected MCU path
e3cnc-tui init-config

# 3. Edit printer.cfg — search for "!!! ADJUST" and fill in your values
nano ~/e3cnc/instances/default/data/config/printer.cfg

# 4. Build and flash Klipper firmware
e3cnc-tui flash-mcu

# 5. Start Klippy
sudo supervisorctl start e3cnc-klipper

# 6. Verify install
e3cnc-tui status

# 7. Run diagnostics
e3cnc-tui diagnose
```

## Instance Layout

Each instance lives under `~/e3cnc/instances/{name}/`:

```
~/e3cnc/instances/
├── default/
│   ├── data/
│   │   ├── config/
│   │   │   └── printer.cfg
│   │   ├── logs/
│   │   └── scripts/
│   └── frontend/
├── cnc_2/
│   └── ...
└── lab/
    └── ...
```

## Common Operations

| Operation | Command |
|---|---|
| Full install | `sudo ./install.sh` or `./e3cnc-tui install` |
| Update stack | `./e3cnc-tui update` |
| Preview update | `./e3cnc-tui update --dry-run` |
| Uninstall | `./e3cnc-tui uninstall` |
| Status | `./e3cnc-tui status` |
| Check deps | `./e3cnc-tui check` |
| Diagnostics | `./e3cnc-tui diagnose` |
| Backup | `./e3cnc-tui backup` |
| Restore | `./e3cnc-tui restore <backup>` |
| List releases | `./e3cnc-tui releases` |
| Rollback | `./e3cnc-tui rollback` |
| Prune old releases | `./e3cnc-tui prune` |
| Prune old backups | `./e3cnc-tui prune-backups` |
| Manage instances | Select "Instances" in the TUI, or `./e3cnc-tui instances` |
| View logs | `./e3cnc-tui logs` |
