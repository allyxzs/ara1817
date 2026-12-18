export interface DocInput { name: string; done: boolean; required: boolean; leadDays: number }
export interface ChecklistInput { destination: string; daysUntil: number; stayDays: number; passportMonthsValid: number; documents: DocInput[] }

const r2 = (v: number) => Math.round(v * 100) / 100;

export function checkDocuments(input: ChecklistInput) {
  if (!input || !input.destination) throw new Error("destination required");
  if (!(input.daysUntil >= 0)) throw new Error("daysUntil must be >= 0");
  if (!(input.stayDays > 0)) throw new Error("stayDays must be > 0");
  if (!(input.passportMonthsValid >= 0)) throw new Error("passportMonthsValid must be >= 0");
  if (!Array.isArray(input.documents) || input.documents.length === 0) throw new Error("documents required");
  const documents = input.documents.map((d) => {
    if (!d.name || !(d.leadDays >= 0)) throw new Error("invalid document");
    return { name: d.name, done: !!d.done, required: !!d.required, leadDays: d.leadDays,
      urgent: !!d.required && !d.done && d.leadDays > input.daysUntil };
  });
  const required = documents.filter((d) => d.required);
  const doneRequired = required.filter((d) => d.done);
  const readinessPct = r2(required.length ? (doneRequired.length / required.length) * 100 : 100);
  const missing = required.filter((d) => !d.done).map((d) => d.name);
  const urgent = documents.filter((d) => d.urgent).map((d) => d.name);
  const passportOk = input.passportMonthsValid >= 6;
  const verdict = readinessPct >= 100 && passportOk ? "ready"
    : readinessPct >= 70 ? "almost" : readinessPct >= 40 ? "atRisk" : "notReady";
  const recommendations: string[] = ["official"];
  if (urgent.length) recommendations.push("urgent");
  if (!passportOk) recommendations.push("passport");
  recommendations.push("copies");
  return { destination: input.destination, daysUntil: input.daysUntil, stayDays: input.stayDays,
    passportMonthsValid: input.passportMonthsValid, passportOk, readinessPct,
    requiredTotal: required.length, requiredDone: doneRequired.length,
    missing, urgent, documents, verdict, recommendations };
}

export const DEMO_INPUT: ChecklistInput = {
  destination: "Portugal (demo)", daysUntil: 45, stayDays: 12, passportMonthsValid: 18,
  documents: [
    { name: "Passport", done: true, required: true, leadDays: 0 },
    { name: "Visa / entry authorization", done: true, required: true, leadDays: 30 },
    { name: "Travel insurance", done: false, required: true, leadDays: 7 },
    { name: "Return ticket", done: true, required: true, leadDays: 0 },
    { name: "Proof of funds", done: true, required: true, leadDays: 3 },
    { name: "Vaccination record", done: false, required: false, leadDays: 14 },
  ],
};
export const demoResult = () => checkDocuments(DEMO_INPUT);
