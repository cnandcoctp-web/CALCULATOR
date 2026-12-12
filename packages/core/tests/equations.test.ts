import { describe, expect, it } from "vitest";
import {
  ACCELERATION, FORCE, LENGTH, MASS, TIME, VELOCITY, dimensionToString, div, mul, pow, sameDimension,
  CONSTANTS, FARADAY, R_GAS, PILOT, validateEquation, type EquationDef,
} from "../src";

describe("dimension algebra", () => {
  it("builds derived dimensions correctly", () => {
    expect(VELOCITY).toEqual([1, 0, -1, 0, 0, 0, 0]);
    expect(ACCELERATION).toEqual([1, 0, -2, 0, 0, 0, 0]);
    expect(FORCE).toEqual([1, 1, -2, 0, 0, 0, 0]);
    expect(dimensionToString(FORCE)).toBe("L M T^-2");
    expect(sameDimension(mul(MASS, ACCELERATION), FORCE)).toBe(true);
    expect(sameDimension(pow(div(LENGTH, ACCELERATION), 0.5), TIME)).toBe(true);
    expect(sameDimension(MASS, LENGTH)).toBe(false);
  });
});

describe("physical constants", () => {
  it("derived R and F agree with the published values", () => {
    expect(Math.abs(R_GAS - 8.31446261815324) / 8.31446261815324).toBeLessThan(1e-12);
    expect(Math.abs(FARADAY - 96485.33212331) / 96485.33212331).toBeLessThan(1e-10);
  });
  it("defining constants have their exact SI-2019 values", () => {
    expect(CONSTANTS.c.value).toBe(299792458);
    expect(CONSTANTS.h.value).toBe(6.62607015e-34);
    expect(CONSTANTS.e.value).toBe(1.602176634e-19);
    expect(CONSTANTS.kB.value).toBe(1.380649e-23);
    expect(CONSTANTS.NA.value).toBe(6.02214076e23);
    expect(CONSTANTS.g0.value).toBe(9.80665);
  });
});

describe("pilot equations pass validation", () => {
  for (const eq of PILOT) {
    it(eq.id, () => expect(validateEquation(eq)).toEqual([]));
  }
  it("has unique ids", () => {
    expect(new Set(PILOT.map((e) => e.id)).size).toBe(PILOT.length);
  });
});

describe("validator catches real mistakes", () => {
  const base = PILOT[0];
  const broken = (patch: Partial<EquationDef>): EquationDef => ({ ...base, ...patch });

  it("flags a dimensionally wrong formula (m*a*t is not a force)", () => {
    const wrong = broken({ dimensionOf: (d) => mul(d.m, mul(d.a, TIME)) });
    expect(validateEquation(wrong).join("\n")).toMatch(/dimensions inconsistent/);
  });
  it("flags a wrongly declared output unit", () => {
    const bad = broken({ output: { ...base.output, dim: MASS } });
    expect(validateEquation(bad).join("\n")).toMatch(/dimensions inconsistent/);
  });
  it("flags a missing source, assumption and definition", () => {
    expect(validateEquation(broken({ sources: [] })).join("\n")).toMatch(/real source/);
    expect(validateEquation(broken({ assumptions: [] })).join("\n")).toMatch(/assumption/);
    const noDef = broken({ inputs: base.inputs.map((i, k) => (k === 0 ? { ...i, definition: "" } : i)) });
    expect(validateEquation(noDef).join("\n")).toMatch(/lacks a definition/);
  });
  it("flags an example that does not match the inputs", () => {
    expect(validateEquation(broken({ example: { m: 1 } })).join("\n")).toMatch(/example must give a value/);
  });
  it("flags a bad id and a non-finite example result", () => {
    expect(validateEquation(broken({ id: "Newton" })).join("\n")).toMatch(/id must look like/);
    expect(validateEquation(broken({ compute: () => NaN })).join("\n")).toMatch(/not finite/);
  });
});

describe("pilot numeric spot-checks (hand-computed)", () => {
  const by = (id: string) => PILOT.find((e) => e.id === id)!;
  it("F = ma", () => expect(by("phys-newton2").compute({ m: 10, a: 3 })).toBe(30));
  it("KE = 1/2 m v^2", () => expect(by("phys-ke").compute({ m: 2, v: 10 })).toBe(100));
  it("weight of a 70 kg person at Earth's surface is about 687 N", () => {
    const f = by("phys-gravitation").compute({ m1: 5.972e24, m2: 70, r: 6.371e6 });
    expect(f).toBeGreaterThan(686);
    expect(f).toBeLessThan(689);
  });
  it("a 1 m pendulum swings in about 2.0064 s (g = 9.80665)", () => expect(by("phys-pendulum").compute({ L: 1 })).toBeCloseTo(2.006410, 5));
  it("2 mol at 300 K in 0.01 m^3 is about 498.9 kPa", () => expect(by("chem-ideal-gas").compute({ n: 2, T: 300, V: 0.01 })).toBeCloseTo(498867.757, 1));
});
