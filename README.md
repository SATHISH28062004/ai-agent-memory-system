# AI Agent Memory System

A small invoice-processing demo that remembers vendor-specific rules ("memory") and uses them to auto-correct or auto-fill invoice fields.

Key ideas:
- Process an invoice: recall vendor memory, apply rules, decide whether human review is needed, and optionally learn from corrections.
- Memory is stored persistently under `data/memory.json`.

Tech used
- Node.js
- TypeScript
- Express (REST API)
- Zod (input validation)
- Morgan (request logging)
- Jest + Supertest (tests)

How the invoice memory engine works
1. `recall`: fetch vendor memory entries (key/value pairs) for the invoice vendor.
2. `apply`: apply any memory-based rules (for example: if `serviceDate` is missing and memory contains `serviceDate`, auto-fill it and record a correction).
3. `decide`: determine whether processing was automatic (confidence high) or requires human review.
4. `learn`: if a human correction occurs, save that rule to vendor memory for future invoices.

Repository layout (important files)
- `src/cli.ts` — CLI wrapper for running the demo and simple commands. See [src/cli.ts](src/cli.ts).
- `src/demo-runner.ts` — small demo that processes two invoices to show learning in action. See [src/demo-runner.ts](src/demo-runner.ts).
- `src/api/server.ts` — Express REST API (POST `/invoice`, GET `/memory/:vendor`, POST `/memory/reset`). See [src/api/server.ts](src/api/server.ts).
- `src/memory/vendorMemory.ts` — JSON-backed memory persistence (`data/memory.json`). See [src/memory/vendorMemory.ts](src/memory/vendorMemory.ts).
- `data/memory.json` — persistent vendor memory store (auto-created).

Installation (from scratch)
1. Install Node.js (v18+ recommended).
2. Clone the repository and change into it:

```bash
git clone <repo-url>
cd ai-agent-memory-system
```

3. Install dependencies:

```bash
npm install
```

Development & demo

- Run the built-in demo (processes Invoice1, simulates a human correction, then processes Invoice2):

```bash
npm run demo
```

- Process a single invoice file via CLI:

```bash
npm run process -- invoices/invoice1.json
```

- Show stored vendor memory via CLI:

```bash
npm run history
```

Run as a server (API)

- Start the API server (development, using ts-node loader):

```bash
npm run api
# server will listen on http://localhost:3000
```

- Build and run the compiled server (production-style):

```bash
npm run build
npm run start
```

API endpoints

- `POST /invoice` — Validate and process an invoice JSON body. Uses Zod validation.
- `GET /memory/:vendor` — Return memory entries for the vendor.
- `POST /memory/reset` — Clears all stored memory.

Example `curl` usage

- Process an invoice (example using `invoices/invoice1.json` in repo):

```bash
curl -s -X POST http://localhost:3000/invoice \
	-H "Content-Type: application/json" \
	--data-binary @invoices/invoice1.json | jq
```

- Get memory for a vendor:

```bash
curl http://localhost:3000/memory/VendorA | jq
```

Example input (invoice)
```json
{
	"vendor": "VendorA",
	"fields": {
		"serviceDate": null,
		"invoiceNumber": "INV-001",
		"amount": 100.0
	}
}
```

Example output (Invoice1 — no memory yet)
```json
{
	"normalizedInvoice": { "vendor": "VendorA", "fields": { "serviceDate": null, "invoiceNumber": "INV-001", "amount": 100 } },
	"proposedCorrections": [],
	"requiresHumanReview": true,
	"reasoning": "No memory found",
	"confidenceScore": 0.3,
	"memoryUpdates": [],
	"auditTrail": [ /* steps */ ]
}
```

Example output (Invoice2 — after learning; `serviceDate` auto-filled)
```json
{
	"normalizedInvoice": { "vendor": "VendorA", "fields": { "serviceDate": "2025-12-24", "invoiceNumber": "INV-002", "amount": 200 } },
	"proposedCorrections": ["serviceDate auto-filled from memory"],
	"requiresHumanReview": false,
	"reasoning": "Applied learned knowledge: serviceDate auto-filled from memory",
	"confidenceScore": 0.85,
	"memoryUpdates": ["serviceDate auto-filled from memory"],
	"auditTrail": [ /* steps */ ]
}
```

Testing

Run unit/integration tests (Jest + Supertest):

```bash
npm test
```

Notes about storage and audit

- Memory is stored in `data/memory.json`. The file is created automatically on first write.
- Audit entries are included in the `auditTrail` of the processing result and are logged to the console via `morgan` for the API.

Future improvements
- Replace `data/memory.json` with a transactional database (SQLite/Postgres) for concurrency and durability.
- Add authentication and authorization for the API.
- Add more robust rule formats (patterns, confidence thresholds, expiration).
- Add end-to-end tests and CI (GitHub Actions) to run lint/build/tests on push.
- Add a web UI for reviewing proposed corrections and accepting/rejecting learned rules.

If you want, I can commit these changes, add CI configuration, or prepare a zip bundle for submission.

See also: [PROJECT.md](PROJECT.md), [API.md](API.md), [DEMO.md](DEMO.md)


