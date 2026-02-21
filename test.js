import {BST} from './BST.js';

// Gives random array of random amount of numbers between 0 to 100
const randomArray = Array.from({length: Math.floor(Math.random() * 20) + 1}, () => Math.floor(Math.random() * 100));
console.log('Random Array:', randomArray);

const bst = new BST(randomArray);
console.log('BST Pretty Print:');
bst.prettyPrint(bst.root);
bst.isBalanced() ? console.log('The tree is balanced.') : console.log('The tree is not balanced.');

// traversals
const callback = value => console.log(value);
console.log('Level-order Traversal:');
bst.levelOrderForEach(callback);
console.log('In-order Traversal:');
bst.inOrderForEach(callback);
console.log('Pre-order Traversal:');
bst.preOrderForEach(callback);
console.log('Post-order Traversal:');
bst.postOrderForEach(callback);

//  unbalancing tree by inserting values greater than 100
bst.insert(101);
bst.insert(102);
console.log('BST Pretty Print after inserting values greater than 100:');
bst.prettyPrint(bst.root);
bst.isBalanced() ? console.log('The tree is balanced.') : console.log('The tree is not balanced.');

// rebalancing tree
bst.rebalance();
console.log('BST Pretty Print after rebalancing:');
bst.prettyPrint(bst.root);
bst.isBalanced() ? console.log('The tree is balanced.') : console.log('The tree is not balanced.');

// deleting values
const valueToDelete = randomArray[Math.floor(Math.random() * randomArray.length)];
console.log(`Deleting value: ${valueToDelete}`);
bst.deleteItem(valueToDelete);
console.log('BST Pretty Print after deletion:');
bst.prettyPrint(bst.root);

// checking if deleted value is still in the tree
console.log(`Checking if value ${valueToDelete} is still in the tree:`, bst.includes(valueToDelete));

// checking if a value that was not deleted is still in the tree
const valueToCheck = randomArray.find(value => value !== valueToDelete);
console.log(`Checking if value ${valueToCheck} is still in the tree:`, bst.includes(valueToCheck));

// rebalancing tree again after deletion
bst.rebalance();
console.log('BST Pretty Print after rebalancing again:');
bst.prettyPrint(bst.root);
bst.isBalanced() ? console.log('The tree is balanced.') : console.log('The tree is not balanced.');