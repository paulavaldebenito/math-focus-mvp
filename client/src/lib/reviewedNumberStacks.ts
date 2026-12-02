/// Cantidad de objetos por opción, revisada a mano. Clave = id de ejercicio, luego id de opción.
const stacks: Record<string, Record<string, number>> = {
  cmvk0gwxg000at7rh9st4yrqe: {
    cmvk0gwxl000bt7rh3mnn5nd8: 9,
    cmvk0gwxl000ct7rh3gfqvsgo: 3,
    cmvk0gwxl000dt7rhc6bd64oa: 8,
    cmvk0gwxl000et7rhhjgm348u: 6,
  },
  cmvk0gwyk000ft7rht3lpt78n: {
    cmvk0gwyq000gt7rh9fr3tanu: 6,
    cmvk0gwyq000ht7rhwi3ma5ez: 15,
    cmvk0gwyq000it7rhtfp585rf: 9,
    cmvk0gwyq000jt7rhp6ezzvc3: 11,
  },
  cmvk0gwzq000kt7rhaf0dvm2o: {
    cmvk0gwzv000lt7rhdjnw12vl: 8,
    cmvk0gwzv000mt7rheny12nw0: 2,
    cmvk0gwzv000nt7rh2xfvf1xx: 5,
    cmvk0gwzv000ot7rhty1b9h7w: 4,
  },
  cmvk0gx0w000pt7rhwcg2y9fc: {
    cmvk0gx11000qt7rhub80vupv: 4,
    cmvk0gx11000rt7rh68nv5add: 17,
    cmvk0gx11000st7rhyz8ctn0j: 14,
    cmvk0gx11000tt7rhyjg151ev: 16,
  },
  cmvk0gx20000ut7rhd38u8c6r: {
    cmvk0gx26000vt7rh62a8bta5: 19,
    cmvk0gx26000wt7rh4j5i60bl: 9,
    cmvk0gx26000xt7rhefojm5yu: 12,
    cmvk0gx26000yt7rhercvpyia: 11,
  },
  cmvk0gx37000zt7rh7kv8hn35: {
    cmvk0gx3c0010t7rh4ur7tu0q: 15,
    cmvk0gx3c0011t7rhi32ky88t: 13,
    cmvk0gx3c0012t7rh9d1lgm76: 17,
    cmvk0gx3c0013t7rhdts6vk90: 16,
  },
};

export function reviewedNumberStacks(exerciseId: string | undefined): Record<string, number> | undefined {
  return exerciseId ? stacks[exerciseId] : undefined;
}
