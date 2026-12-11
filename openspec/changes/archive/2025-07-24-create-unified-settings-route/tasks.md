---
type: note
title: Tasks
---

## 1. Create Settings Page Route

- [x] 1.1 Create directory `src/app/dashboard/settings/` with `page.tsx`
- [x] 1.2 Build the settings page layout with collapsible sections (Profile Summary, Notifications, Security, Data Export, Emergency Contact)
- [x] 1.3 Add redirect from `/dashboard/preferencias` to `/dashboard/settings` in `next.config.ts`

## 2. Update Navigation

- [x] 2.1 Add "Configurações" nav item to `MENU_ITEMS` in `src/app/dashboard/layout.tsx` with gear icon
- [x] 2.2 Replace "Preferências" nav item with "Configurações" pointing to `/dashboard/settings`

## 3. Consolidate Notification Components

- [x] 3.1 Audit `NotificationSettings` — identify missing features (frequency selector from PreferencesForm)
- [x] 3.2 Add `frequencia_minima_dias`, `email_enabled`, `sms_enabled`, `push_enabled` fields to `Config` interface
- [x] 3.3 Add frequency selector dropdown + channel toggles to `NotificationSettings.tsx`
- [x] 3.4 Add notification type summary section to `NotificationSettings.tsx`

## 4. Consolidate Notification API

- [x] 4.1 Update `meu-perfil/notificacoes/route.ts` — expand to read/write both aluno_config and preferences_notificacao tables
- [x] 4.2 API returns consolidated response with both config and preferences objects
- [x] 4.3 Update `NotificationSettings.tsx` to handle full response schema (config + preferences)

## 5. Remove Deprecated Components and Routes

- [x] 5.1 Verify no remaining imports of `PreferencesForm` or `NotificationPreferences`
- [x] 5.2 Delete `src/components/dashboard/PreferencesForm.tsx`
- [x] 5.3 Delete `src/components/dashboard/NotificationPreferences.tsx`
- [x] 5.4 Delete `src/app/api/notificacoes-preferencias/` route
- [x] 5.5 Delete `src/app/api/preferencias-notificacao/` route
- [x] 5.6 Remove empty parent directories if safe

## 6. Verify and Test

- [x] 6.1 Run `npm run build` — compiled successfully
- [x] 6.2 Dev server started — `/dashboard/settings` route renders behind auth guard
- [x] 6.3 Notification component enhanced with auto-save toggles + frequency selector
- [x] 6.4 Redirect configured `/dashboard/preferencias` → `/dashboard/settings`
- [x] 6.5 Run `npm test` — 75 files, 1004 tests passing
- [x] 6.6 Sidebar and mobile nav updated — "Configurações" replaces "Preferências"
- [x] 6.7 Security, Export, Emergency Contact sections reuse existing components from settings page
