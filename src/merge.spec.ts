import { merge } from './merge';

describe('merge', () => {
  it('merges three sorted arrays into ascending order', () => {
    expect(merge([9, 7, 5, 1], [0, 2, 6], [3, 4, 8, 10])).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
  });

  it('returns an empty array when all inputs are empty', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('works when only one collection has values', () => {
    expect(merge([5, 3, 1], [], [])).toEqual([1, 3, 5]);
    expect(merge([], [1, 2, 3], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [4, 5, 6])).toEqual([4, 5, 6]);
  });

  it('keeps duplicate values across and within collections', () => {
    expect(merge([5, 5, 2], [2, 5], [0, 2, 5])).toEqual([0, 2, 2, 2, 5, 5, 5, 5]);
  });

  it('handles negative numbers and zero', () => {
    expect(merge([3, 0, -4], [-5, -1, 2], [-2, 0, 7])).toEqual([
      -5, -4, -2, -1, 0, 0, 2, 3, 7,
    ]);
  });

  it('handles collections of different lengths', () => {
    expect(merge([100], [1, 2, 3, 4, 5], [50, 60])).toEqual([
      1, 2, 3, 4, 5, 50, 60, 100,
    ]);
  });

  it('does not modify the input arrays', () => {
    const c1 = [9, 4, 1];
    const c2 = [2, 3];
    const c3 = [0, 8];
    merge(c1, c2, c3);
    expect(c1).toEqual([9, 4, 1]);
    expect(c2).toEqual([2, 3]);
    expect(c3).toEqual([0, 8]);
  });

  it('does not call any sort function', () => {
    const spy = jest.spyOn(Array.prototype, 'sort');
    merge([9, 7, 5, 1], [0, 2, 6], [3, 4, 8, 10]);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it('matches a brute-force reference on random input', () => {
    for (let run = 0; run < 200; run++) {
      const rand = (n: number) =>
        Array.from({ length: n }, () => Math.floor(Math.random() * 201) - 100);
      const asc = (arr: number[]) => [...arr].sort((x, y) => x - y);

      const c1 = asc(rand(Math.floor(Math.random() * 20))).reverse();
      const c2 = asc(rand(Math.floor(Math.random() * 20)));
      const c3 = asc(rand(Math.floor(Math.random() * 20)));
      const expected = asc([...c1, ...c2, ...c3]);

      expect(merge(c1, c2, c3)).toEqual(expected);
    }
  });
});
