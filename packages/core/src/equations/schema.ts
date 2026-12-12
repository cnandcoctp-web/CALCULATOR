import type { Dimension } from "./dimensions";

export type Subject = "mathematics" | "physics" | "chemistry" | "biology" | "geography";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface VariableDef {
  key: string;
  symbol: string;
  name: string;
  /** one-sentence plain-language definition for learners */
  definition: string;
  /** display unit, e.g. "m/s²" ("" if dimensionless) */
  unit: string;
  dim: Dimension;
  /** practice-mode random range */
  range: { min: number; max: number; decimals?: number };
}

export interface EquationDef {
  /** stable id, e.g. "phys-newton2" */
  id: string;
  subject: Subject;
  topic: string;
  difficulty: Difficulty;
  name: string;
  /** human-readable formula */
  formula: string;
  /** plain-language statement of what the equation says */
  summary: string;
  /** why it works / where it comes from, a short paragraph */
  explanation: string;
  /** conditions under which the equation is valid */
  assumptions: string[];
  inputs: VariableDef[];
  output: { symbol: string; name: string; definition: string; unit: string; dim: Dimension };
  /** numeric implementation (SI units unless the unit field says otherwise); NaN when outside its domain */
  compute: (v: Record<string, number>) => number;
  /**
   * Dimensional analysis: given the dimension of each input (by key), return the dimension the formula produces.
   * Written separately from `compute`; it must equal output.dim.
   */
  dimensionOf: (d: Record<string, Dimension>) => Dimension;
  /** worked-example inputs (answer is computed, then cross-checked independently) */
  example: Record<string, number>;
  /** at least one citation: textbook, standard, or reference (no invented sources) */
  sources: string[];
}
