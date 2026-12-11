---
type: note
title: Proposal
---

## Why

The app has no `/settings` route — there is no single place where users can manage all their configuration. Instead, settings are scattered: notification preferences live at `/dashboard/preferencias`, profile editing at `/dashboard/meu-perfil`, and there are **three separate notification preference components** (`PreferencesForm`, `NotificationPreferences`, `NotificationSettings`) hitting **three different API endpoints** (`notificacoes-preferencias`, `preferencias-notificacao`, `meu-perfil/notificacoes`) with inconsistent UX patterns (form + submit vs auto-save toggles). This duplication causes maintenance overhead, inconsistent user experience, and potential data inconsistency.

## What Changes

- **Create a `/settings` route** as the single point of entry for all user configuration, with sections: Profile, Notifications, Security, Export Data, and Emergency Contact
- **Deprecate and remove** the duplicate `/dashboard/preferencias` page (currently using `PreferencesForm`)
- **Consolidate** the three notification preference components into one canonical component — extend `NotificationSettings` (already used in `/dashboard/meu-perfil`) with all features
- **Choose one canonical API endpoint** for notification preferences — promote `meu-perfil/notificacoes` and deprecate the other two (`notificacoes-preferencias`, `preferencias-notificacao`)
- **Add `/settings` to the dashboard navigation** menu

## Capabilities

### New Capabilities
- `unified-settings`: A single `/settings` route with sections for Profile, Notifications, Security, Data Export, and Emergency Contact, migrating scattered config pages under one roof

### Modified Capabilities
<!-- No existing specs to modify — first change in this project -->

## Impact

- **New route**: `src/app/dashboard/settings/` (under dashboard layout for auth-protected access)
- **Components removed**: `src/components/dashboard/PreferencesForm.tsx`, `src/components/dashboard/NotificationPreferences.tsx` (after consolidation)
- **Components modified**: `src/components/profile/NotificationSettings.tsx` (expanded), `src/app/dashboard/layout.tsx` (add nav link)
- **API deprecation**: `src/app/api/notificacoes-preferencias/`, `src/app/api/preferencias-notificacao/` (remove after consolidating to `meu-perfil/notificacoes`)
- **Navigation**: Add `/dashboard/settings` to `MENU_ITEMS` in dashboard layout; remove `/dashboard/preferencias` reference
