function treeByLevels(rootNode) {
    if (!rootNode) return [];

    const result = [];
    var queue = [rootNode];
    var i = 0;

    while (i < queue.length) {
        const current = queue[i++];

        result.push(current.value);

        if (current.left) { queue.push(current.left) };
        if (current.right) { queue.push(current.right) };
    }

    return result;
}

class Node {
    constructor(value, left = null, right = null) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

const treeOne =
    new Node(2,
        new Node(8,
            new Node(1),
            new Node(3)
        ),
        new Node(9,
            new Node(4),
            new Node(5)
        )
    );


console.log(treeByLevels(treeOne)) // [2,8,9,1,3,4,5]

// https://www.codewars.com/kata/52bef5e3588c56132c0003bc/train/javascript
// n+n = O(n)
