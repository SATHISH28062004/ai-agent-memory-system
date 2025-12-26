export function addAudit(audit: any[], step: string, details: string) {
  audit.push({
      step,
      timestamp: new Date().toISOString(),
      details
  });
}
