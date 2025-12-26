import express from "express";
import morgan from "morgan";
import fs from "fs";
import path from "path";
import { InvoiceSchema } from "./validation.js";
import { processInvoice } from "../index.js";
import { getVendorMemory, saveVendorMemory, resetMemory } from "../memory/vendorMemory.js";

const app = express();
const PORT = process.env.PORT || 3000;

// logging
app.use(morgan('combined'));
app.use(express.json());

app.post('/invoice', async (req: any, res: any) => {
  const parse = InvoiceSchema.safeParse(req.body);
  if(!parse.success) return res.status(400).json({ error: parse.error.format() });
  const invoice = parse.data;
  const result = await processInvoice(invoice as any);
  res.json(result);
});

app.get('/memory/:vendor', async (req: any, res: any) => {
  const vendor = req.params.vendor;
  const mem = await getVendorMemory(vendor);
  res.json(mem);
});

app.post('/memory/reset', async (req: any, res: any) => {
  await resetMemory();
  res.json({ ok: true });
});

if (process.argv[1] && (process.argv[1].endsWith('server.ts') || process.argv[1].endsWith('server.js'))) {
  app.listen(PORT, () => console.log(`API listening on ${PORT}`));
}

export default app;
