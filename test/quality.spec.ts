import { decreased, increased } from '@/quality';

describe('Quality', () => {
  it('adds one point below the maximum', () => {
    expect(increased(10)).toBe(11);
    expect(increased(50)).toBe(50);
  });

  it('removes one point above the minimum', () => {
    expect(decreased(10)).toBe(9);
    expect(decreased(0)).toBe(0);
  });

  it('removes several points without going below the minimum', () => {
    expect(decreased(10, 4)).toBe(6);
    expect(decreased(3, 4)).toBe(0);
  });
});
