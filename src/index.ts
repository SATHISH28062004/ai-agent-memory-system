import { recall } from "./engine/recall.js";
import { applyMemory } from "./engine/apply.js";
import { decide } from "./engine/decide.js";
import { learn } from "./engine/learn.js";
import type { OutputFormat } from "./types.js";
import { addAudit } from "./utils/audit.js";

export async function processInvoice(invoice:any):Promise<OutputFormat>{
    const audit:any[]=[];
    addAudit(audit,"start","Invoice processing started");

    const memory = await recall(invoice,audit);
    const {invoice:newInvoice,corrections} = applyMemory(invoice,memory,audit);
    const decision = decide(corrections);

    if(decision.auto){
        await learn(invoice,corrections,audit);
    }

    return {
        normalizedInvoice:newInvoice,
        proposedCorrections:corrections,
        requiresHumanReview:decision.humanReview,
        reasoning: decision.auto ? `Applied learned knowledge: ${corrections.join('; ')}` : "No memory found",
        confidenceScore:decision.confidence,
        memoryUpdates:corrections,
        auditTrail:audit
    };
}
