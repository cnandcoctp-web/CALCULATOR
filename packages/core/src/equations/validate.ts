import { dimensionToString, sameDimension, type Dimension } from "./dimensions";
import type { EquationDef } from "./schema";

/** Returns a list of problems; an empty list means the equation passes structural and dimensional checks. */
export function validateEquation(eq: EquationDef): string[] {
  const p: string[] = [];
  const need = (cond: boolean, msg: string) => {
    if (!cond) p.push(`${eq.id}: ${msg}`);
  };

  need(/^(math|phys|chem|bio|geo)-[a-z0-9-]+$/.test(eq.id), "id must look like 'phys-newton2'");
  for (const f of ["name", "formula", "summary", "explanation", "topic"] as const) need(eq[f].trim().length > 3, `${f} is empty`);
  need(eq.assumptions.length > 0, "needs at least one stated assumption");
  need(eq.sources.length > 0 && eq.sources.every((s) => s.trim().length > 5), "needs at least one real source");
  need(eq.inputs.length > 0, "needs inputs");

  const keys = eq.inputs.map((i) => i.key);
  need(new Set(keys).size === keys.length, "duplicate input keys");
  need(JSON.stringify(Object.keys(eq.example).sort()) === JSON.stringify([...keys].sort()), "example must give a value for every input and nothing else");
  for (const i of eq.inputs) {
    need(i.definition.trim().length > 5, `input ${i.key} lacks a definition`);
    need(i.range.min < i.range.max, `input ${i.key} has an empty range`);
  }

  const dims: Record<string, Dimension> = {};
  for (const i of eq.inputs) dims[i.key] = i.dim;
  try {
    const got = eq.dimensionOf(dims);
    need(sameDimension(got, eq.output.dim), `dimensions inconsistent: formula gives ${dimensionToString(got)} but output is declared ${dimensionToString(eq.output.dim)}`);
  } catch (e) {
    p.push(`${eq.id}: dimensionOf threw ${(e as Error).message}`);
  }

  try {
    need(Number.isFinite(eq.compute(eq.example)), "compute(example) is not finite");
  } catch (e) {
    p.push(`${eq.id}: compute threw ${(e as Error).message}`);
  }
  return p;
}
