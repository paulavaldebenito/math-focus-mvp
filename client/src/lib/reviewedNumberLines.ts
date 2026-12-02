/// Números que se marcan en la recta, revisados a mano. Clave = id de ejercicio.
const lines: Record<string, number[]> = {
  cmvk0gx4a0014t7rhe0qjsvx7: [12, 7, 15, 9],
  cmvk0gx5e0019t7rhb0tyvtp5: [18, 3, 10, 13],
};

export function reviewedNumberLine(exerciseId: string | undefined): number[] | undefined {
  return exerciseId ? lines[exerciseId] : undefined;
}
