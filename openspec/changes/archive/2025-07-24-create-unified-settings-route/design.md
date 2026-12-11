---
type: note
title: Design
---

## Context

The app currently has settings scattered across multiple routes and components:
- `/dashboard/meu-perfil`: Profile editing, notification settings (via `NotificationSettings`), security zone, data export, emergency contact
- `/dashboard/preferencias`: Notification preferences (via `PreferencesForm` using a different API)
- Three notification components (`PreferencesForm`, `NotificationPreferences`, `NotificationSettings`) hitting three separate API endpoints

This leads to redundant code, inconsistent UX patterns (form+submit vs auto-save toggles), and maintenance overhead. Users have no single "Settings" destination.

## Goals / Non-Goals

**Goals:**
- Create a `/dashboard/settings` route serving as the unified settings page
- Consolidate the three notification components into one canonical `NotificationSettings` component
- Consolidate the notification API endpoints to use `meu-perfil/notificacoes` as the single source of truth
- Deprecate and remove duplicate components and API routes
- Add proper navigation link in the sidebar and mobile nav

**Non-Goals:**
- Creating a new notification system from scratch (keeping existing backend logic)
- Internationalization or theming changes
- Admin-level settings (those stay at `/admin/`)
- Real-time settings sync or websocket push

## Decisions

### Decision 1: Route under `/dashboard/` not `/settings`
- **Rationale**: The dashboard layout already provides auth protection, sidebar navigation, and mobile nav bar. Creating a standalone `/settings` route would require duplicating auth middleware and layout. Nesting under `/dashboard/settings` inherits all of this.
- **Alternatives considered**: Standalone `/settings` — rejected because it would need a separate layout or duplicated auth guard.

### Decision 2: Use `NotificationSettings` as the canonical component, not `PreferencesForm`
- **Rationale**: `NotificationSettings` (at `src/components/profile/NotificationSettings.tsx`) uses auto-save toggles (better UX), is already used in `/dashboard/meu-perfil`, and hits `meu-perfil/notificacoes` (the best-named API endpoint). `PreferencesForm` uses a full form+submit pattern which is dated.
- **Migration**: `NotificationSettings` needs some features from `PreferencesForm` — specifically the frequency selector and notification summary display.
- **Alternatives considered**: Keep both — rejected because it maintains confusion.

### Decision 3: Canonical API endpoint is `meu-perfil/notificacoes`
- **Rationale**: RESTful naming under the profile resource. The other two (`notificacoes-preferencias`, `preferencias-notificacao`) are awkward Portuguese constructions naming the notification type instead of the resource owner.
- **Migration**: Update the canonical endpoint's JSON response to include all fields from the other two (the `config` object and the flat preference fields), then delete the other two route files.

### Decision 4: Settings page sections
- **Sections** (order): Profile Summary → Notification Preferences → Security → Data Export → Emergency Contact
- Each section is a collapsible card for visual density, matching the existing dashboard card pattern
- Profile Summary is read-only (edit link goes to `/dashboard/meu-perfil`)

## Risks / Trade-offs

- **[Risk]** Users who bookmarked `/dashboard/preferencias` will get a 404 after removal → **Mitigation**: Add a Next.js redirect from `/dashboard/preferencias` to `/dashboard/settings` in `next.config.js` or via a catch-all redirect
- **[Risk]** Backend API deprecation — other code might still reference the old endpoints → **Mitigation**: Audit all `fetch()` calls for the old endpoints before removing the routes
- **[Trade-off]** Putting settings under dashboard means non-student roles don't have a settings page yet → Acceptable for now — admin settings can be added separately to `/admin/settings`
