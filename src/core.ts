// ARA 1553 FOIA Request Builder — pure core. Educational letter builder:
// not legal advice; deadlines/forms vary by jurisdiction and agency.
export interface Payload {
  agency?: string; subject?: string; records?: string[]; format?: string;
  requester?: string; contact?: string; deadline_days?: number;
  fee_waiver?: boolean; reference_date?: string; language?: string;
}
export const REFERENCE = "2026-12-18";
export function demoPayload(): Payload {
  return { agency: "City Transparency Office",
    subject: "Contract and invoices for park lighting maintenance, 2025",
    records: ["Signed contract", "Monthly invoices 2025", "Inspection reports"],
    format: "digital (PDF/CSV)", requester: "Maria Silva", contact: "maria@example.org",
    deadline_days: 20, fee_waiver: true, reference_date: REFERENCE, language: "en" };
}
function addBusinessDays(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00Z"); let left = days;
  while (left > 0) { d.setUTCDate(d.getUTCDate() + 1); const wd = d.getUTCDay(); if (wd !== 0 && wd !== 6) left--; }
  return d.toISOString().slice(0, 10);
}
const T: Record<string, Record<string, string>> = {
  en: { to: "To", subject: "Subject: public information request —", dear: "Dear Sir or Madam,",
    body: "Under the applicable public-information / freedom-of-information rules, I request access to the following records:",
    format: "Preferred format", fee: "I request a fee waiver / reduction where the law allows, as this request serves the public interest.",
    deadline: "Please respond within the legal deadline; my planning estimate is", days: "business days, by",
    thanks: "Thank you for your attention.", signed: "Sincerely" },
  pt: { to: "Para", subject: "Assunto: pedido de acesso à informação pública —", dear: "Prezados senhores,",
    body: "Com base nas regras aplicáveis de acesso à informação pública, solicito acesso aos seguintes documentos:",
    format: "Formato preferido", fee: "Solicito isenção/redução de taxas onde a lei permitir, por interesse público.",
    deadline: "Peço resposta no prazo legal; minha estimativa de planejamento é de", days: "dias úteis, até",
    thanks: "Agradeço a atenção.", signed: "Atenciosamente" },
  es: { to: "Para", subject: "Asunto: solicitud de acceso a la información pública —", dear: "Estimados señores:",
    body: "Con base en las normas aplicables de acceso a la información pública, solicito acceso a los siguientes documentos:",
    format: "Formato preferido", fee: "Solicito exención/reducción de tasas donde la ley lo permita, por interés público.",
    deadline: "Pido respuesta en el plazo legal; mi estimación de planificación es de", days: "días hábiles, hasta el",
    thanks: "Gracias por su atención.", signed: "Atentamente" },
};
export function analyze(p: Payload) {
  if (!p || typeof p !== "object" || Array.isArray(p)) throw new Error("payload must be a JSON object");
  const lang = ["en", "pt", "es"].includes(String(p.language)) ? String(p.language) : "en";
  const t = T[lang];
  const records = Array.isArray(p.records) ? p.records.map(String).filter((s) => s.trim()) : [];
  const checks = { agency: !!p.agency?.trim(), subject: !!p.subject?.trim(), records: records.length > 0,
    format: !!p.format?.trim(), requester: !!p.requester?.trim(), contact: !!p.contact?.trim() };
  const done = Object.values(checks).filter(Boolean).length;
  const completeness = Math.round((100 * done) / Object.keys(checks).length);
  const missing = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);
  const days = Number(p.deadline_days ?? 20);
  if (!Number.isFinite(days) || days < 1 || days > 365) throw new Error("deadline_days must be 1..365");
  const ref = String(p.reference_date || REFERENCE);
  const due = addBusinessDays(ref, days);
  const lines = [t.to + ": " + (p.agency || "—"), t.subject + " " + (p.subject || "—"), "", t.dear, "", t.body,
    ...records.map((r, i) => (i + 1) + ". " + r), "", t.format + ": " + (p.format || "—") + "."];
  if (p.fee_waiver) lines.push(t.fee);
  lines.push(t.deadline + " " + days + " " + t.days + " " + due + ".", "", t.thanks, t.signed + ",", p.requester || "—", p.contact || "");
  return { agent: "ara1553", language: lang, completeness_score: completeness, checks, missing,
    records_count: records.length, deadline_business_days: days, response_due_estimate: due,
    letter: lines.join("\n"),
    disclaimer: "Educational letter builder; not legal advice. Deadlines and forms vary — verify with the agency/official rules." };
}
export function chartSvg(): string {
  const r = analyze(demoPayload());
  const rows: Array<[string, number]> = [["completeness", r.completeness_score], ["records", r.records_count * 25],
    ["checks done", Object.values(r.checks).filter(Boolean).length * 16]];
  const bars = rows.map(([label, v], i) => {
    const y = 80 + i * 70; const w = Math.min(500, Math.round(v * 5));
    return `<text x="30" y="${y + 18}" fill="#e2e8f0" font-size="15">${label}</text><rect x="220" y="${y}" width="500" height="26" rx="8" fill="#1e293b"/><rect x="220" y="${y}" width="${w}" height="26" rx="8" fill="#2dd4bf"/><text x="735" y="${y + 18}" fill="#2dd4bf" font-size="15">${v}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 340"><rect width="800" height="340" fill="#0b1020"/><text x="30" y="42" fill="#eef2ff" font-size="22" font-family="sans-serif">ARA 1553 · Request completeness</text>${bars}<text x="30" y="318" fill="#94a3b8" font-size="14">due estimate ${r.response_due_estimate} · demo 2026-12-18</text></svg>\n`;
}
