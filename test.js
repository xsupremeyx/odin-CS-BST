import {BST} from './BST.js';

const bst = new BST([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
bst.prettyPrint(bst.root);
bst.includes(9) ? console.log('Found 9') : console.log('9 not found');
bst.includes(10) ? console.log('Found 10') : console.log('10 not found');

bst.insert(10);
bst.prettyPrint(bst.root);
bst.includes(10) ? console.log('Found 10') : console.log('10 not found');