export function addAudit(audit, step, details) {
    audit.push({
        step,
        timestamp: new Date().toISOString(),
        details
    });
}
//# sourceMappingURL=audit.js.map