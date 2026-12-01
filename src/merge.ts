/**
 * Merge three pre-sorted integer arrays into one array sorted ascending.
 *
 * - collection1 is sorted descending (max -> min)
 * - collection2 and collection3 are sorted ascending (min -> max)
 *
 * No sort function is used. collection1 is read from its last index so that
 * all three inputs are consumed from their smallest value, then a three-way
 * merge picks the smallest head on every step.
 *
 * Time: O(n1 + n2 + n3)  Space: O(n1 + n2 + n3) for the result.
 * Input arrays are not modified.
 */
export function merge(
  collection1: number[],
  collection2: number[],
  collection3: number[],
): number[] {
  const result: number[] = [];

  let i = collection1.length - 1; // walks collection1 backwards (ascending)
  let j = 0;
  let k = 0;

  while (i >= 0 || j < collection2.length || k < collection3.length) {
    const a = i >= 0 ? collection1[i] : Infinity;
    const b = j < collection2.length ? collection2[j] : Infinity;
    const c = k < collection3.length ? collection3[k] : Infinity;

    if (a <= b && a <= c) {
      result.push(a);
      i--;
    } else if (b <= c) {
      result.push(b);
      j++;
    } else {
      result.push(c);
      k++;
    }
  }

  return result;
}
