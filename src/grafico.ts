import { demoResult } from "./core.ts";
export function graficoSvg(): string {
  const r = demoResult();
  const W = 880, rowH = 58, H = 120 + r.documents.length * rowH;
  let body = "";
  r.documents.forEach((d, i) => {
    const y = 96 + i * rowH;
    const w = Math.min(420, (d.leadDays / 45) * 420);
    body += `<circle cx="70" cy="${y + 12}" r="17" fill="none" stroke="${d.done ? "#f59e0b" : "#3a4a63"}" stroke-width="3" stroke-dasharray="6 4"/>`
      + `<text x="70" y="${y + 18}" fill="${d.done ? "#f59e0b" : "#8fa3bc"}" font-size="14" font-weight="bold" text-anchor="middle" font-family="sans-serif">${d.done ? "OK" : ".."}</text>`
      + `<text x="108" y="${y + 18}" fill="#e8eef7" font-size="16" font-family="sans-serif">${d.name}</text>`
      + `<rect x="470" y="${y + 2}" width="${Math.max(4, w).toFixed(1)}" height="16" rx="8" fill="${d.required ? "#f59e0b" : "#475569"}"/>`
      + `<text x="470" y="${y + 38}" fill="#9fb0c3" font-size="12" font-family="sans-serif">lead ${d.leadDays}d${d.required ? " · required" : " · optional"}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" rx="18" fill="#0a101c"/>`
    + `<text x="36" y="46" fill="#e8eef7" font-size="24" font-weight="bold" font-family="sans-serif">ARA 1817 · Visa and Document Checklist</text>`
    + `<text x="36" y="72" fill="#f59e0b" font-size="15" font-family="sans-serif">readiness ${r.readinessPct}% · ${r.destination} · departure in ${r.daysUntil} days</text>${body}</svg>\n`;
}
