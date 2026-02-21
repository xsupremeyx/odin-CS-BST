import {BST} from './BST.js';

const bst = new BST([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
// bst.prettyPrint(bst.root);
// bst.includes(9) ? console.log('Found 9') : console.log('9 not found');
// bst.includes(10) ? console.log('Found 10') : console.log('10 not found');

// bst.insert(10);
// // bst.insert(9);
// // bst.prettyPrint(bst.root);
// // bst.includes(10) ? console.log('Found 10') : console.log('10 not found');

// bst.prettyPrint(bst.root);

// bst.deleteItem(10);
// bst.prettyPrint(bst.root);
// // bst.includes(10) ? console.log('Found 10') : console.log('10 not found');

// bst.deleteItem(9);
// bst.prettyPrint(bst.root);
// // bst.includes(9) ? console.log('Found 9') : console.log('9 not found');

// bst.deleteItem(23);
// bst.prettyPrint(bst.root);
// // bst.includes(23) ? console.log('Found 23') : console.log('23 not found');

// bst.deleteItem(67);
// bst.prettyPrint(bst.root);

// bst.deleteItem(8);
// bst.prettyPrint(bst.root);

bst.prettyPrint(bst.root);
// const logValue = (value) => console.log(value);
// console.log('Level Order:');
// bst.levelOrderForEach(logValue);
// console.log('Post Order:');
// bst.postOrderForEach(logValue);
// console.log('Pre Order:');
// bst.preOrderForEach(logValue);
// console.log('In Order:');
// bst.inOrderForEach(logValue);

// console.log(bst.numberofNodes())

console.log(bst.depth(9))
console.log(bst.depth(8))
console.log(bst.depth(67))
console.log(bst.depth(6345))
console.log(bst.depth(10))

console.log(bst.height(9))
console.log(bst.height(8))
console.log(bst.height(67))
console.log(bst.height(6345))
console.log(bst.height(10))

bst.insert(10);
// console.log(bst.depth(10))
// console.log(bst.height(10))
// console.log(bst.height(8))
bst.prettyPrint(bst.root);
console.log(bst.isBalanced())
bst.rebalance();
bst.prettyPrint(bst.root);
console.log(bst.isBalanced())




