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
}