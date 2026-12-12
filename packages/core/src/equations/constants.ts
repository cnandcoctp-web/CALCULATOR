import { AMOUNT, ENERGY, FORCE, LENGTH, MASS, ONE, TEMPERATURE, TIME, VELOCITY, div, mul, pow, type Dimension } from "./dimensions";

export interface Constant {
  symbol: string;
  name: string;
  value: number;
  unit: string;
  dim: Dimension;
  /** exact = defined value in the 2019 SI; measured = experimental value with uncertainty */
  kind: "exact" | "measured";
  source: string;
}

const SI2019 = "SI 2019 defining constant (BIPM SI Brochure, 9th ed.)";

export const CONSTANTS = {
  c: { symbol: "c", name: "Speed of light in vacuum", value: 299792458, unit: "m/s", dim: VELOCITY, kind: "exact", source: SI2019 },
  h: { symbol: "h", name: "Planck constant", value: 6.62607015e-34, unit: "J·s", dim: mul(ENERGY, TIME), kind: "exact", source: SI2019 },
  e: { symbol: "e", name: "Elementary charge", value: 1.602176634e-19, unit: "C", dim: [0, 0, 1, 1, 0, 0, 0], kind: "exact", source: SI2019 },
  kB: { symbol: "k_B", name: "Boltzmann constant", value: 1.380649e-23, unit: "J/K", dim: div(ENERGY, TEMPERATURE), kind: "exact", source: SI2019 },
  NA: { symbol: "N_A", name: "Avogadro constant", value: 6.02214076e23, unit: "1/mol", dim: pow(AMOUNT, -1), kind: "exact", source: SI2019 },
  G: {
    symbol: "G",
    name: "Newtonian constant of gravitation",
    value: 6.6743e-11,
    unit: "m³/(kg·s²)",
    dim: div(mul(FORCE, pow(LENGTH, 2)), pow(MASS, 2)),
    kind: "measured",
    source: "CODATA 2018 recommended value, u = 1.5e-15 (NIST)",
  },
  g0: { symbol: "g", name: "Standard gravity", value: 9.80665, unit: "m/s²", dim: div(VELOCITY, TIME), kind: "exact", source: "CGPM 1901 conventional value" },
} as const satisfies Record<string, Constant>;

/** Derived: molar gas constant R = N_A · k_B and Faraday constant F = N_A · e. */
export const R_GAS = CONSTANTS.NA.value * CONSTANTS.kB.value;
export const R_GAS_DIM: Dimension = div(ENERGY, mul(AMOUNT, TEMPERATURE));
export const FARADAY = CONSTANTS.NA.value * CONSTANTS.e.value;
export const DIMENSIONLESS = ONE;
