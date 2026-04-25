# AI Code Reviewer With Auto-Fix Validation

Feature-based React frontend plus a MERN-style backend for reviewing JavaScript or React code, proposing context-aware fixes, and validating those fixes before they are marked accepted.

## Stack

- Frontend: Vite, React, Tailwind CSS, ES modules
- Backend: Node.js, Express, Mongoose-ready persistence, Zod validation
- Review engine: AST-based static analysis, deterministic auto-fix transforms, optional LLM provider hook
- Validation gate: syntax parsing, quality regression check, and executable test cases

## Project structure

```text
client/
  src/
    app/
    features/reviewer/
    shared/
server/
  src/
    config/
    features/reviews/
    middleware/
    models/
    routes/
shared/
  reviewContract.js
```

## Run locally

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and the API runs on `http://localhost:5000`.

## Validation model

Generated fixes are only treated as accepted when:

1. The fixed file parses successfully.
2. Static findings do not regress.
3. All supplied validation cases pass.

If a fix fails validation, it is returned as blocked instead of accepted.

## Environment

Copy the examples if you want persistence or an external AI provider:

- `server/.env.example`
- `client/.env.example`

MongoDB is optional. If `MONGODB_URI` is missing, the app still works without persistence.
Groq is optional. If `GROQ_API_KEY` is missing, the backend falls back to heuristic fixes.
