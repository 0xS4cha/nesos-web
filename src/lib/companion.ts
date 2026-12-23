/** The shape of a companion, as the app draws it: see CompanionShape in CompanionFigure.swift. */
export type Shape = { depths: number[]; turns: number[]; width: number; spacing: number; height: number; tilt: number };

export function shapeOf(name: string): Shape {
  const wrap = (value: bigint) => BigInt.asUintN(64, value);
  let state = 0xcbf29ce484222325n;
  for (const byte of new TextEncoder().encode(name)) state = wrap((state ^ BigInt(byte)) * 0x100000001b3n);
  const next = () => {
    state = wrap(state * 6364136223846793005n + 1442695040888963407n);
    return Number(state >> 40n) / 2 ** 24;
  };
  const lead = Math.floor(next() * 3);
  const depths: number[] = [], turns: number[] = [];
  [0.05, 0.065, 0.045].forEach((depth, index) => {
    depths.push(depth * (index === lead ? 1 : 0.3 * next()));
    turns.push(next() * 2 * Math.PI);
  });
  return { depths, turns, width: 1 + 0.12 * next(), spacing: 4.6 + 1.6 * next(), height: 8 + 1.8 * next(), tilt: (next() - 0.5) * 0.16 };
}

/** `amount` of the way from one shape to another: a name being typed melts into the next one. */
export function blend(from: Shape, to: Shape, amount: number): Shape {
  const mix = (a: number, b: number) => a + (b - a) * amount;
  const list = (a: number[], b: number[]) => a.map((value, index) => mix(value, b[index]));
  return {
    depths: list(from.depths, to.depths), turns: list(from.turns, to.turns), width: mix(from.width, to.width),
    spacing: mix(from.spacing, to.spacing), height: mix(from.height, to.height), tilt: mix(from.tilt, to.tilt),
  };
}

const RADIUS = 16.5, POINTS = 96;
export function outline(shape: Shape, sway: number) {
  let path = "";
  for (let step = 0; step < POINTS; step++) {
    const angle = (step / POINTS) * 2 * Math.PI;
    let reach = RADIUS;
    shape.depths.forEach((depth, index) => {
      reach += RADIUS * depth * Math.cos((index + 2) * angle + shape.turns[index] + sway * (index === 1 ? -1 : 1));
    });
    path += `${step ? "L" : "M"}${(shape.width * reach * Math.cos(angle)).toFixed(2)} ${(reach * Math.sin(angle)).toFixed(2)}`;
  }
  return `${path}Z`;
}
