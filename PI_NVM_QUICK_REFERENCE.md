# Quick Reference: Pi + NVM Setup

## Current Setup ✅

```
Node.js:  v24.15.0  (from NVM ~/.nvm/versions/node/v24.15.0)
npm:      11.12.1   (from NVM)
Pi:       0.73.0    (installed via NVM npm)
```

## Verify Setup

```bash
# One-liner to verify all 3 components
echo "Node: $(node -v)" && echo "npm: $(npm -v)" && echo "Pi: $(pi --version)"

# Detailed check
which node    # Should show: ~/.nvm/versions/node/v24.15.0/bin/node
which npm     # Should show: ~/.nvm/versions/node/v24.15.0/bin/npm
which pi      # Should show: ~/.nvm/versions/node/v24.15.0/bin/pi
```

## Common Tasks

### Update Pi
```bash
npm install -g @mariozechner/pi-coding-agent@latest
```

### Update Node.js
```bash
nvm install --lts  # Install latest LTS
nvm use --lts      # Switch to it
echo "v24" > ~/.nvm/alias/default  # Update default
```

### Switch Node Versions
```bash
nvm ls              # List available
nvm use v20.20.2    # Switch to v20
nvm use default     # Back to v24.15.0
```

### Install Global Package
```bash
npm install -g <package>  # Goes to: ~/.nvm/versions/node/v24.15.0/lib/node_modules
```

## Configuration Location

- **NVM Config:** `~/.nvm/`
- **Node Versions:** `~/.nvm/versions/node/`
- **Default Version:** `~/.nvm/alias/default`
- **Shell Config:** `~/.zshrc` (lines ~120-135)

## If Pi Breaks

```bash
# Option 1: Reinstall Pi
npm uninstall -g @mariozechner/pi-coding-agent
npm install -g @mariozechner/pi-coding-agent

# Option 2: Check Node/npm
which node node --version
which npm npm --version

# Option 3: Force NVM default
nvm use default
which pi pi --version
```

## Key Principle

**NVM Node ALWAYS takes precedence over Homebrew Node** thanks to ~/.zshrc PATH configuration.

```bash
# Path order in ~/.zshrc:
# 1. NVM: ~/.nvm/versions/node/v24.15.0/bin
# 2. Homebrew: /opt/homebrew/bin  
# 3. System: /usr/bin, /bin, etc.
```

---

**No more Homebrew dependency for Node.js!** 🎉
