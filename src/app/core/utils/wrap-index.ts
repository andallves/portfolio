/** Mantém um índice dentro de [0, length), dando a volta nas pontas. */
export const wrapIndex = (index: number, length: number) =>
  ((index % length) + length) % length;
