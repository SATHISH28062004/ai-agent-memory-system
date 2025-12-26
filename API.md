# API

POST /invoice
- Body: invoice JSON (see schema in src/api/validation.ts)
- Returns processing result

GET /memory/:vendor
- Returns vendor memory array

POST /memory/reset
- Clears all memory
