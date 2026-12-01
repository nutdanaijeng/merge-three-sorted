# merge-three-sorted

TypeScript implementation of

```
merge(int[] collection_1, int[] collection_2, int[] collection_3) : int[]
```

which returns all values sorted ascending, given that

- `collection_1` is already sorted from max to min
- `collection_2` and `collection_3` are already sorted from min to max

No sort function is used in the implementation.

## Approach

`collection_1` is read from its last index, so all three inputs are consumed
from their smallest value. On every step the smallest of the three current
values is appended to the result (a three-way merge, like the merge step of
merge sort).

- Time complexity: O(n1 + n2 + n3)
- Space complexity: O(n1 + n2 + n3) for the result array
- Input arrays are not modified

## Requirements

- Node.js 18 or later
- npm

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

Example output:

```
merged      : [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ]
```

## Unit test

```bash
npm test
```

With coverage report:

```bash
npm run test:cov
```

Note: the test file uses `sort` only to build the expected result for the
random comparison test. The implementation in `src/merge.ts` does not, and
one test checks that `Array.prototype.sort` is never called by `merge`.
