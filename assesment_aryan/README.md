# Forked Assessment - Tests Added

This repository contains the original starter code plus added tests for the assessment.

## How to run

### Backend
1. cd backend
2. npm ci
3. npm test            # unit tests
4. npm run test:e2e   # e2e tests (requires project's AppModule to be present)

### Frontend
1. cd frontend
2. npm ci
3. npx playwright install --with-deps
4. npm run test:e2e

## Notes
Tests assume default app endpoints and UI selectors as described in the assessment.md. If your app uses different selectors or endpoint paths, adjust the tests in frontend/e2e and backend/src/todos/__tests__ accordingly.
