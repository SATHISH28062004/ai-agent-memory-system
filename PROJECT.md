# Project Overview

This project is an AI-agent memory system that processes invoices, recalls vendor-specific rules (memory), applies them, and learns from human corrections.

Architecture:
- `src/engine/*` core processing logic
- `src/memory/vendorMemory.ts` JSON-backed persistent storage (`data/memory.json`)
- `src/api/` Express API
- `src/cli.ts` CLI wrapper for demo usage

Setup:
- `npm install`
- `npm run demo` to run the demo
- `npm run api` to run the HTTP API

