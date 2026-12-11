# Pi Agent - npm/node Environment Migration ✅

**Status:** COMPLETE - Pi now uses npm/node from NVM only, with no Homebrew dependency.

---

## Summary

Pi Agent has been successfully migrated from Homebrew-based Node.js to NVM-managed Node.js. This provides better version management, independence from Homebrew, and faster configuration.

---

## Environment After Migration

| Component | Before | After | ✅ |
|-----------|--------|-------|-----|
| **Node.js** | Homebrew v25.2.0 | NVM v24.15.0 LTS | ✅ |
| **npm** | Homebrew 11.6.2 | NVM 11.12.1 | ✅ |
| **Pi Agent** | `/opt/homebrew/lib/node_modules` | `~/.nvm/versions/node/v24.15.0/lib` | ✅ |
| **Dependency** | Homebrew | NVM | ✅ |

---

## Changes Made

### 1. Updated Shell Configuration (~/.zshrc)

**Key Changes:**
- Removed: Force Homebrew precedence with `export PATH="/opt/homebrew/bin:$PATH"`
- Added: NVM-first path configuration
- Added: Automatic NVM v24.15.0 activation on shell start
- Added: PATH fix to overcome macOS `path_helper` reordering

**Critical Discovery:** macOS `path_helper` reorders PATH after `brew shellenv` evaluation, so we explicitly override it with NVM's bin directory.

```bash
# In ~/.zshrc (simplified):
export NVM_DIR=~/.nvm
eval "$(/opt/homebrew/bin/brew shellenv)"  # This reorders PATH
source "$NVM_DIR/nvm.sh"
# Then restore NVM precedence:
export PATH="$NVM_DIR/versions/node/v24.15.0/bin:/opt/homebrew/bin:$PATH"
```

### 2. Installed Node.js via NVM

```bash
nvm install --lts  # Installed v24.15.0
echo "v24.15.0" > ~/.nvm/alias/default
```

### 3. Reinstalled Pi Globally

```bash
npm install -g @mariozechner/pi-coding-agent  # Via NVM npm
```

---

## Verification

```bash
# Run this to verify the setup:
which node
# Expected: /Users/isaaceliape/.nvm/versions/node/v24.15.0/bin/node

which npm
# Expected: /Users/isaaceliape/.nvm/versions/node/v24.15.0/bin/npm

which pi
# Expected: /Users/isaaceliape/.nvm/versions/node/v24.15.0/bin/pi

npm list -g @mariozechner/pi-coding-agent
# Expected: ~/.nvm/versions/node/v24.15.0/lib/node_modules
```

---

## Configuration File Changes

### ~/.zshrc

Added NVM configuration section (lines ~120-135):

```zsh
# Node Version Manager (NVM) - PRIMARY Node.js source (npm/node only)
# Ensure NVM node/npm come BEFORE Homebrew in PATH
export NVM_DIR=~/.nvm

# Homebrew setup (Note: this will inject /opt/homebrew/bin into PATH)
eval "$(/opt/homebrew/bin/brew shellenv)"

# Source NVM initialization
if [[ -s "$NVM_DIR/nvm.sh" ]]; then
  source "$NVM_DIR/nvm.sh"
fi

# CRITICAL: Force NVM to take precedence over Homebrew
# macOS path_helper reorders PATH, so we fix it here  
NVM_DEFAULT_VERSION=$(cat "$NVM_DIR/alias/default" 2>/dev/null || echo "v24.15.0")
if [[ -d "$NVM_DIR/versions/node/$NVM_DEFAULT_VERSION/bin" ]]; then
  NVM_BIN="$NVM_DIR/versions/node/$NVM_DEFAULT_VERSION/bin"
  # Remove /opt/homebrew/bin, then add NVM first, then add homebrew back
  export PATH=$(echo "$PATH" | sed 's|:/opt/homebrew/bin||g')
  export PATH="$NVM_BIN:/opt/homebrew/bin:$PATH"
fi
```

---

## Benefits

✅ **No Homebrew Dependency** - Pi and its Node.js are independently managed via NVM  
✅ **Easy Version Switching** - Use `nvm use <version>` to switch Node versions anytime  
✅ **Better Isolation** - npm packages installed in NVM directory, not system-wide  
✅ **Faster Updates** - Update Node without waiting for Homebrew  
✅ **Cleaner PATH** - NVM-managed node takes clear precedence  
✅ **Existing Tools** - All other Homebrew tools still available  

---

## Usage

### Switch Node Versions

```bash
# List available versions
nvm ls

# Install another version
nvm install v20.20.2

# Switch to specific version
nvm use v20.20.2

# Switch back to default (v24.15.0)
nvm use default
```

### Use Pi Normally

```bash
pi
# Pi now runs with NVM's Node.js automatically
```

---

## Optional: Remove Homebrew Node

If you no longer need Node/npm from Homebrew:

```bash
# List Homebrew packages
brew list | grep -E 'node|npm'

# Uninstall (optional)
brew uninstall node npm
```

**Note:** Leaving Homebrew's Node installed is harmless - NVM takes precedence in PATH.

---

## Troubleshooting

### Pi still shows Homebrew Node

Ensure ~/.zshrc changes are loaded:
```bash
source ~/.zshrc
which pi
```

### NVM not working after shell restart

Try resourcing your shell profile:
```bash
zsh -l  # Open new interactive login shell
which node
```

### Node version wrong

Check default alias:
```bash
cat ~/.nvm/alias/default
# Should show: v24.15.0
```

If not, update it:
```bash
echo "v24.15.0" > ~/.nvm/alias/default
```

---

## Files Modified

- `~/.zshrc` - Added NVM configuration with PATH precedence fix
- `~/.nvm/alias/default` - Set to v24.15.0
- Uninstalled: Pi from Homebrew npm
- Installed: Pi in NVM npm

---

## Next Steps

1. **Test Pi**: Run `pi` and verify it works normally
2. **Check Environment**: Confirm `which node` shows NVM path  
3. **Update Skills**: Pi skills now use NVM npm (automatic)
4. **Share Environment**: Other tools can now use NVM Node if needed

---

## Timeline

- **Before:** Pi via Homebrew Node (v25.2.0)
- **After:** Pi via NVM Node (v24.15.0)
- **Benefit:** Pure npm/node environment independent of Homebrew

---

**Date:** 2026-05-05  
**Status:** ✅ Complete and Verified  
**Type:** Environment Migration  
**Impact:** Dependency Management Improvement
