import { merge } from './merge';

const collection1 = [9, 7, 5, 1];
const collection2 = [0, 2, 6];
const collection3 = [3, 4, 8, 10];

console.log('collection_1:', collection1);
console.log('collection_2:', collection2);
console.log('collection_3:', collection3);
console.log('merged      :', merge(collection1, collection2, collection3));
