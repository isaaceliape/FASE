---
type: note
title: Test Running Guide - Training Day Editing Feature
---

# Test Running Guide - Training Day Editing Feature

## Quick Start

### Prerequisites
1. Ensure Node.js v20.20.2 is installed (specified in `.nvmrc`)
   ```bash
   nvm use  # Uses version from .nvmrc
   node --version  # Should be v20.20.2+
   ```

2. Dependencies installed
   ```bash
   npm install
   ```

3. Development server running (for E2E tests)
   ```bash
   tmux new-session -d -s dev "npm run dev"
   # Check it's ready
   tmux capture-pane -t dev -p | tail -10
   ```

---

## Running Tests

### Unit Tests Only

**Run all unit tests:**
```bash
npx vitest run
```

**Run specific test file:**
```bash
npx vitest run src/tests/api/admin-planos-dia-update.spec.ts
npx vitest run src/tests/api/admin-planos-exercicio-update.spec.ts
```

**Run with UI (interactive):**
```bash
npm run test:ui
```

**Run with coverage report:**
```bash
npm run test:coverage
```

**Watch mode (auto-rerun on file changes):**
```bash
npx vitest src/tests/api/
```

---

### E2E Tests Only

**Run all E2E tests:**
```bash
npm run test:e2e
```

**Run specific test file:**
```bash
npx playwright test e2e/admin-plano-dia-editar.spec.ts
```

**Run in UI mode (interactive):**
```bash
npm run test:e2e:ui
```

**Run in headed mode (see browser):**
```bash
npx playwright test e2e/admin-plano-dia-editar.spec.ts --headed
```

**Debug mode (step through tests):**
```bash
npx playwright test e2e/admin-plano-dia-editar.spec.ts --debug
```

---

### Run All Tests

```bash
npm run test:ui          # Unit tests with UI
npm run test:e2e         # E2E tests (headless)
npm run test:e2e:ui      # E2E tests with UI
```

---

## Test Files

### Unit Tests
| File | Location | Tests | Coverage |
|------|----------|-------|----------|
| Training Day Update API | `src/tests/api/admin-planos-dia-update.spec.ts` | 14 | PUT endpoint for `/api/admin/planos/[id]/dias/[diaId]` |
| Exercise Update API | `src/tests/api/admin-planos-exercicio-update.spec.ts` | 19 | PUT + DELETE endpoints for exercises |

### E2E Tests
| File | Location | Tests | Coverage |
|------|----------|-------|----------|
| Admin Plan Day Edit | `e2e/admin-plano-dia-editar.spec.ts` | 10 | Full user workflow for training day editing |

---

## Test Scenarios

### Unit Tests - Training Day API

1. **Authentication & Authorization** (2 tests)
   - Unauthenticated users get 401
   - Non-admin users get 403

2. **Input Validation** (3 tests)
   - Empty nome field is rejected
   - Invalid dia_semana is rejected
   - Negative duracao_minutos is rejected

3. **Successful Updates** (4 tests)
   - Update all fields together
   - Update single field (partial update)
   - Accept ordem = 0 (nonnegative constraint)
   - Accept null values for nullable fields

4. **Error Handling** (3 tests)
   - Return 404 when training day not found
   - Handle database errors gracefully
   - Return proper error messages

5. **Edge Cases** (2 tests)
   - Validate field constraints are enforced
   - Test all nullable field combinations

### Unit Tests - Exercise API

1. **PUT Endpoint** (14 tests)
   - Same auth/validation structure as training day
   - Test series, repeticoes, descanso_segundos, observacoes updates
   - Nullable observacoes field
   - Partial updates
   - Empty update handling

2. **DELETE Endpoint** (5 tests)
   - Auth & authorization
   - Successful deletion
   - 404 when not found
   - Error handling

### E2E Tests - Training Day Editing

1. **UI Element Visibility** (1 test)
   - All form fields are visible

2. **Field Updates** (3 tests)
   - nome field updates
   - foco field updates
   - duracao_minutos field updates

3. **Save Functionality** (2 tests)
   - Save button is visible
   - Save button triggers API call

4. **User Experience** (3 tests)
   - Success toast appears after save
   - No auto-save on blur
   - Multiple fields can be updated before save

5. **Data Persistence** (1 test)
   - Changes persist after page reload

---

## Expected Test Results

### Unit Tests
All 33 tests should pass:
- 14 tests for training day update API
- 19 tests for exercise API (14 PUT + 5 DELETE)

### E2E Tests
All 10 tests should pass, testing:
- Form field availability and editability
- No auto-save behavior
- Explicit save button functionality
- Success feedback (toasts)
- Data persistence

---

## Troubleshooting

### Dev Server Won't Start
```bash
# Kill any existing process
pkill -f "npm run dev"

# Kill tmux session if stuck
tmux kill-session -t dev

# Start fresh
tmux new-session -d -s dev "npm run dev"
tmux capture-pane -t dev -p  # Check output
```

### Tests Won't Run
1. Check Node version:
   ```bash
   node --version  # Should be v20+
   ```

2. Clear cache and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Check dev server is running on :3000
   ```bash
   curl http://localhost:3000
   ```

### E2E Tests Timeout
- Increase timeout in `playwright.config.ts` (currently 60s)
- Check dev server is responsive: `npm run dev` in separate terminal

### Mock Errors in Unit Tests
- Ensure vitest mocks are cleared between tests (done in `beforeEach`)
- Check mock paths match actual module imports

---

## Test Environment Variables

The test setup automatically loads `.env.local` for database connection testing.

Required for database tests:
- Database connection string (if testing with real DB)
- Any required API keys

The tests use mocked database calls by default, so no database connection needed.

---

## CI/CD Integration

### In GitHub Actions
Tests run with:
```bash
npm run test:e2e    # E2E tests (2 retries in CI)
npx vitest run      # Unit tests (single pass)
```

### Before Deployment
```bash
# Verify all tests pass
npm run test:e2e && npx vitest run

# Check TypeScript
npx tsc --noEmit

# Build project
npm run build
```

---

## Files Modified/Created

### New Test Files
- `e2e/admin-plano-dia-editar.spec.ts` - E2E tests
- `src/tests/api/admin-planos-dia-update.spec.ts` - Unit tests
- `src/tests/api/admin-planos-exercicio-update.spec.ts` - Unit tests

### Documentation Files
- `TESTS_SUMMARY.md` - Detailed test coverage summary
- `TEST_RUNNING_GUIDE.md` - This file

### No Changes to Source Code
- All implementation changes were in previous steps
- These tests verify existing functionality

---

## Next Steps

1. **Run tests** to verify functionality:
   ```bash
   npm run test:e2e
   npx vitest run
   ```

2. **Check coverage** with:
   ```bash
   npm run test:coverage
   ```

3. **Review test output** and fix any failures

4. **Commit tests** once passing:
   ```bash
   git add e2e/admin-plano-dia-editar.spec.ts src/tests/api/
   git commit -m "test: add comprehensive tests for training day editing"
   ```

---

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Project Test Configuration](./vitest.config.ts)
- [Playwright Configuration](./playwright.config.ts)
