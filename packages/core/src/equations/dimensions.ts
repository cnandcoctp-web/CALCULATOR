/**
 * Dimensional analysis on the seven SI base dimensions.
 * Order: [length L, mass M, time T, electric current I, temperature Θ, amount N, luminous intensity J].
 * Angles are treated as dimensionless (radian = 1), as in the SI.
 */
export type Dimension = readonly [number, number, number, number, number, number, number];

const unit = (i: number): Dimension => [0, 1, 2, 3, 4, 5, 6].map((k) => (k === i ? 1 : 0)) as unknown as Dimension;

export const ONE: Dimension = [0, 0, 0, 0, 0, 0, 0];
export const LENGTH = unit(0);
export const MASS = unit(1);
export const TIME = unit(2);
export const CURRENT = unit(3);
export const TEMPERATURE = unit(4);
export const AMOUNT = unit(5);
export const LUMINOUS = unit(6);

export const mul = (a: Dimension, b: Dimension): Dimension => a.map((x, i) => x + b[i]) as unknown as Dimension;
export const div = (a: Dimension, b: Dimension): Dimension => a.map((x, i) => x - b[i]) as unknown as Dimension;
export const pow = (a: Dimension, n: number): Dimension => a.map((x) => x * n) as unknown as Dimension;

export const sameDimension = (a: Dimension, b: Dimension): boolean =>
  a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-12);

// Derived dimensions
export const AREA = pow(LENGTH, 2);
export const VOLUME = pow(LENGTH, 3);
export const VELOCITY = div(LENGTH, TIME);
export const ACCELERATION = div(VELOCITY, TIME);
export const FREQUENCY = pow(TIME, -1);
export const FORCE = mul(MASS, ACCELERATION);
export const ENERGY = mul(FORCE, LENGTH);
export const POWER = div(ENERGY, TIME);
export const PRESSURE = div(FORCE, AREA);
export const CHARGE = mul(CURRENT, TIME);
export const VOLTAGE = div(POWER, CURRENT);
export const RESISTANCE = div(VOLTAGE, CURRENT);
export const MOLAR_MASS = div(MASS, AMOUNT);
export const CONCENTRATION = div(AMOUNT, VOLUME);

const SYMBOLS = ["L", "M", "T", "I", "Θ", "N", "J"];
export function dimensionToString(d: Dimension): string {
  const parts = d.flatMap((e, i) => (Math.abs(e) < 1e-12 ? [] : [e === 1 ? SYMBOLS[i] : `${SYMBOLS[i]}^${e}`]));
  return parts.length ? parts.join(" ") : "1 (dimensionless)";
}
