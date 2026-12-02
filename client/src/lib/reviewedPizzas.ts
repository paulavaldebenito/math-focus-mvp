/** Reviewed round-pizza fraction questions: literal pizzas and equal slices per pizza, by exact exercise ID. */
export interface PizzaAid { pizzas: number; slices: number }

type Guard = { den: number } | null; // den = the bank's fraction bar denominator; null = no visual or image
const R: Record<string, [PizzaAid, Guard]> = {
  cmuli7is100pp6krh8k51jbw9: [{ pizzas: 1, slices: 4 }, { den: 4 }],
  cmulu2wkb03vk4crh4pgj6xpt: [{ pizzas: 1, slices: 4 }, { den: 4 }],
  cmulu2wny03zg4crhjmjd6ubp: [{ pizzas: 1, slices: 4 }, { den: 4 }],
  cmvjh3npj003pa6rhy1z8g15b: [{ pizzas: 1, slices: 4 }, null],
  cmvjh3nx8004oa6rhmdxd78cb: [{ pizzas: 1, slices: 4 }, null],
  cmuli7j2m010m6krhl5nhaw0u: [{ pizzas: 1, slices: 8 }, { den: 8 }],
  cmulu2xsp053g4crh1giclebz: [{ pizzas: 1, slices: 8 }, { den: 8 }],
  cmulu2yr6060x4crhjgamlb9e: [{ pizzas: 1, slices: 8 }, { den: 8 }],
  cmvjiu5iq001caqrho2vn8dym: [{ pizzas: 1, slices: 6 }, null],
  cmvjjdwn9002hnirhvq0s30gn: [{ pizzas: 3, slices: 4 }, null],
};

export function reviewedPizzaFor(id: string | undefined, image: unknown, visual: unknown): PizzaAid | undefined {
  const entry = id ? R[id] : undefined;
  if (!entry) return undefined;
  const [aid, guard] = entry;
  if (guard === null) return !image && !visual ? aid : undefined;
  const v = visual as { kind?: string; bars?: { den: number }[] } | null;
  return !image && v?.kind === 'fraccion' && v.bars?.length === 1 && v.bars[0]!.den === guard.den ? aid : undefined;
}

/** Toggle one slice (pizza index, slice index) as eaten; never mutates. */
export function toggleSlice(eaten: readonly string[], pizza: number, slice: number): string[] {
  const key = `${pizza}:${slice}`;
  return eaten.includes(key) ? eaten.filter((k) => k !== key) : [...eaten, key];
}
