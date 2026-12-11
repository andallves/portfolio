import { wrapIndex } from './wrap-index';

describe('wrapIndex', () => {
  it('mantém índices válidos', () => {
    expect(wrapIndex(2, 5)).toBe(2);
  });

  it('volta para o início ao passar do fim', () => {
    expect(wrapIndex(5, 5)).toBe(0);
    expect(wrapIndex(7, 5)).toBe(2);
  });

  it('vai para o fim ao passar do início', () => {
    expect(wrapIndex(-1, 5)).toBe(4);
    expect(wrapIndex(-6, 5)).toBe(4);
  });
});
