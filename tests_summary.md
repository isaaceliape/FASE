---
type: note
title: Training Day Editing - Test Coverage Summary
---

# Training Day Editing - Test Coverage Summary

## Overview
Comprehensive unit and E2E tests for the training day (treino) editing feature added to the admin plan review page.

## Test Files Created

### 1. E2E Tests: `/e2e/admin-plano-dia-editar.spec.ts`

**Purpose**: Test the complete user workflow for editing training days in the admin interface.

**Test Coverage**:
- ✅ Displays editable training day fields (nome, foco, duracao_minutos, dia_semana)
- ✅ Updates nome field and verifies value change
- ✅ Updates foco field and verifies value change
- ✅ Updates duracao_minutos field and verifies value change
- ✅ Save button is visible inside training day card
- ✅ Save button triggers API call and returns success response
- ✅ Success toast notification appears after save
- ✅ No auto-save on blur (fields only respond to onChange)
- ✅ Multiple field updates can be made before save
- ✅ Changes persist after page reload
- ✅ Required field validation (validates nome field)
- ✅ Exercise elements are rendered within training day card

**Key Test Patterns Used**:
- Form field selection by placeholder text
- Button selection by aria-label (Salvar Dia de Treino)
- API response interception with `waitForResponse`
- Blur event testing to verify no auto-save
- Multiple field updates in sequence
- Page reload and persistence verification

**Run Command**:
```bash
npm run test:e2e -- e2e/admin-plano-dia-editar.spec.ts
```

---

### 2. Unit Tests - Training Day API: `/src/tests/api/admin-planos-dia-update.spec.ts`

**Purpose**: Test the PUT API endpoint for updating training days (`/api/admin/planos/[id]/dias/[diaId]`).

**Test Coverage**:

#### Authentication & Authorization
- ✅ Returns 401 Unauthorized when no user is authenticated
- ✅ Returns 403 Forbidden when user is not admin
- ✅ Accepts only admin role for updates

#### Validation
- ✅ Returns 400 Bad Request when required nome field is empty
- ✅ Returns 400 when dia_semana is out of range (> 6 or < 0)
- ✅ Returns 400 when duracao_minutos is negative
- ✅ Validates all Zod schema constraints

#### Success Cases
- ✅ Successfully updates all training day fields (nome, foco, duracao_minutos, dia_semana, ordem)
- ✅ Handles partial updates (only updates specified fields)
- ✅ Accepts ordem = 0 (tests nonnegative constraint fix)
- ✅ Allows null values for nullable fields (foco, duracao_minutos)
- ✅ Returns updated record data with all fields

#### Error Handling
- ✅ Returns 404 when training day not found
- ✅ Handles database errors gracefully with 500 response
- ✅ Returns appropriate error messages

**Key Schema Fixes Verified**:
1. `ordem: z.number().int().nonnegative()` - accepts 0 and positive values
2. `foco: z.string().nullable()` - accepts null values
3. `duracao_minutos: z.number().int().nonnegative().nullable()` - accepts null and >= 0

**Run Command**:
```bash
npx vitest run src/tests/api/admin-planos-dia-update.spec.ts
```

---

### 3. Unit Tests - Exercise API: `/src/tests/api/admin-planos-exercicio-update.spec.ts`

**Purpose**: Test both PUT and DELETE endpoints for exercises within training days.

#### PUT Endpoint Tests (`/api/admin/planos/[id]/dias/[diaId]/exercicios/[exercicioId]`)

**Test Coverage**:

**Authentication & Authorization**
- ✅ Returns 401 when not authenticated
- ✅ Returns 403 when not admin

**Validation**
- ✅ Returns 400 when series = 0 (must be positive)
- ✅ Returns 400 when descanso_segundos is negative
- ✅ Validates all field types and constraints

**Success Cases**
- ✅ Updates series field
- ✅ Updates repeticoes field
- ✅ Updates descanso_segundos field
- ✅ Handles null observacoes correctly (field can be null)
- ✅ Accepts string observacoes values
- ✅ Multiple field updates simultaneously
- ✅ No updates required (returns success with unchanged record)
- ✅ Returns 200 with updated exercise data

**Error Handling**
- ✅ Returns 404 when exercise not found
- ✅ Handles database errors gracefully

#### DELETE Endpoint Tests

**Test Coverage**:
- ✅ Returns 401 when not authenticated
- ✅ Returns 403 when not admin
- ✅ Successfully deletes exercise
- ✅ Returns 404 when exercise not found
- ✅ Handles database errors gracefully

**Key Schema Fixes Verified**:
1. `series: z.number().int().positive()` - requires positive values
2. `descanso_segundos: z.number().int().nonnegative()` - accepts 0 and positive
3. `observacoes: z.string().nullable().optional()` - accepts null and undefined

**Run Command**:
```bash
npx vitest run src/tests/api/admin-planos-exercicio-update.spec.ts
```

---

## Test Execution

### Unit Tests
```bash
# Run all unit tests
npx vitest run

# Run specific test file
npx vitest run src/tests/api/admin-planos-dia-update.spec.ts

# Run with UI
npm run test:ui

# Run with coverage
npm run test:coverage
```

### E2E Tests
```bash
# Run all E2E tests
npm run test:e2e

# Run specific test file
npx playwright test e2e/admin-plano-dia-editar.spec.ts

# Run in UI mode
npm run test:e2e:ui

# Run in headed mode (see browser)
npx playwright test e2e/admin-plano-dia-editar.spec.ts --headed
```

---

## Coverage Summary

### Routes Tested
- `PUT /api/admin/planos/[id]/dias/[diaId]` - 14 test cases
- `PUT /api/admin/planos/[id]/dias/[diaId]/exercicios/[exercicioId]` - 14 test cases
- `DELETE /api/admin/planos/[id]/dias/[diaId]/exercicios/[exercicioId]` - 5 test cases
- Admin Plan Review Page UI - 10 test cases

### Total Tests: 43

### Key Features Tested
1. **Form State Management**: onChange handlers for all fields
2. **No Auto-save**: Blur events don't trigger saves
3. **Explicit Save**: Button click triggers API call
4. **API Validation**: Zod schemas with proper constraints
5. **Authentication**: Role-based access control (admin only)
6. **Error Handling**: 400, 401, 403, 404, 500 status codes
7. **Data Types**: String, number, nullable, nonnegative constraints
8. **Edge Cases**: Zero values, null values, empty updates, missing records

---

## Implementation Details

### Test Structure
- Uses Vitest for unit tests with jsdom environment
- Uses Playwright for E2E tests with real browser automation
- Mocks database and auth modules in unit tests
- Real API calls in E2E tests against dev server

### Mock Pattern
```typescript
vi.mock('@/lib/auth');
vi.mock('@/lib/db-pg');

// Use mocked functions
vi.mocked(auth.getCurrentUser).mockResolvedValueOnce(user);
vi.mocked(db.query).mockResolvedValueOnce({ rows: [], rowCount: 0 });
```

### E2E Test Pattern
```typescript
test('should test feature', async ({ page }) => {
  await page.goto('/admin/planos/review/1/editar');
  
  const input = page.locator('input[placeholder*="..."]');
  await input.fill(newValue);
  
  const button = page.getByRole('button', { name: /Salvar/i });
  await button.click();
  
  await expect(input).toHaveValue(newValue);
});
```

---

## Notes

- All tests follow project conventions (Playwright patterns from existing tests)
- Tests verify the schema validation fixes made during implementation
- E2E tests include both happy path and error scenarios
- Unit tests cover authentication, validation, and database interactions
- Tests are self-contained and can run independently
