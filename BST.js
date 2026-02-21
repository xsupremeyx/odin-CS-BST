class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

export class BST {
    constructor(array){
        this.root = this.#buildTreeFromSorted(array);
    }

    #buildTreeFromSorted = (array) => {
        const sortedArray = [...new Set(array)].sort((a,b) => a - b);
        return this.#buildTree(sortedArray);
    }

    #buildTree = (array, s = 0, e = array.length - 1) => {
        if (s > e) return null;
        const mid = Math.floor((s+e)/2);
        const node = new Node(array[mid]);
        node.left = this.#buildTree(array,s,mid-1);
        node.right = this.#buildTree(array,mid+1,e);
        return node;
    }

    prettyPrint = (node, prefix = '', isLeft = true) => {
        if (node === null || node === undefined) {
            return;
        }

        this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
        this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

    includes = (value, node = this.root) => {
        if (node === null) return false;
        if (node.data === value) return true;
        if( value < node.data) return this.includes(value, node.left);
        return this.includes(value, node.right);
    }

    insert = (value, node = this.root) => {
        if (node === null) return;
        if (node.data === value) return;
        if( value < node.data){
            if (node.left === null){
                node.left = new Node(value);
                return;
            }
            this.insert(value, node.left);
        }
        else {
            if (node.right === null){
                node.right = new Node(value);
                return;
            }
            this.insert(value, node.right);
        }
    }
    #getSuccessor = (node) => {
        node = node.right;
        while (node !== null && node.left !== null){
            node = node.left;
        }
        return node;
    }

    deleteItem = (value, node = this.root) => {
        if ( node === null ) return node;

        if ( node.data > value ){
            node.left = this.deleteItem(value, node.left);
        }

        else if ( node.data < value){
            node.right = this.deleteItem(value, node.right);
        }

        else {
            // case 1: 0 or 1 child
            if (node.left === null) return node.right;
            if (node.right === null) return node.left;

            //  case 2: 2 children
            const succ = this.#getSuccessor(node);
            node.data = succ.data;
            node.right = this.deleteItem(succ.data, node.right);
        }
        return node;
    }

    levelOrderForEach = (callback) => {
        if ( callback !== null && typeof callback !== 'function'){
            throw new Error('Callback is not a function!');
        }
        else{
            const queue = [];
            queue.push(this.root);
            while (queue.length > 0){
                const node = queue.shift();
                callback(node.data);
                if(node.left !== null) queue.push(node.left);
                if(node.right !== null) queue.push(node.right);
            }
        }
    }

    inOrderForEach = (callback, node = this.root) => {
        if ( callback !== null && typeof callback !== 'function'){
            throw new Error('Callback is not a function!');
        }
        else{
            if (node === null) return;
            this.inOrderForEach(callback, node.left);
            callback(node.data);
            this.inOrderForEach(callback, node.right);
        }
    }

    preOrderForEach = (callback, node = this.root) => {
        if ( callback !== null && typeof callback !== 'function'){
            throw new Error('Callback is not a function!');
        }
        else{
            if (node === null) return;
            callback(node.data);
            this.preOrderForEach(callback, node.left);
            this.preOrderForEach(callback, node.right);
        }
    }

    postOrderForEach = (callback, node = this.root) => {
        if ( callback !== null && typeof callback !== 'function'){
            throw new Error('Callback is not a function!');
        }
        else{
            if (node === null) return;
            this.postOrderForEach(callback, node.left);
            this.postOrderForEach(callback, node.right);
            callback(node.data);

        }
    }

    numberofNodes = () => {
        let nodes = 0;
        const countNodes = () => {
            nodes++;
        }
        this.preOrderForEach(countNodes);
        return nodes;
    }

    depth = (value, node = this.root, count = 0) => {
        if (node === null) return undefined;
        if (node.data === value){
            return count;
        }
        if( value < node.data){
            return this.depth(value, node.left, count + 1);
        } 
        return this.depth(value, node.right, count + 1);
    }

    #findNode = (value, node = this.root) => {
        if (node === null) return undefined;
        if (node.data === value) return node;
        if( value < node.data) return this.#findNode(value, node.left);
        return this.#findNode(value, node.right);
    }

    height = (value) => {
        const node = this.#findNode(value);
        if (node === undefined) return undefined;
        const heightHelper = (node) => {
            if (node === null) return -1;
            const leftHeight = heightHelper(node.left);
            const rightHeight = heightHelper(node.right);
            return Math.max(leftHeight, rightHeight) + 1;
        }
        return heightHelper(node);
    }

    isBalanced = () => {
        const checkBalance = (node) => {
            if (node === null) return 0;
            const leftHeight = checkBalance(node.left);
            if (leftHeight === -1) return -1;
            const rightHeight = checkBalance(node.right);
            if (rightHeight === -1) return -1;
            if (Math.abs(leftHeight - rightHeight) > 1) return -1;
            return Math.max(leftHeight, rightHeight) + 1;
        }
        return checkBalance(this.root) !== -1;
    }

    rebalance = () => {
        const newValues = [];
        this.inOrderForEach((value) => newValues.push(value));
        this.root = this.#buildTree(newValues);
    }
}