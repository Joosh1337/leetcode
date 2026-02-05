/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number}
 */
var diameterOfBinaryTree = function(root) {
    const treeLength = getBinaryTreeLength(root) + 1
    let diameter = 0;
    let level = 1; // First level 0 is assumed, let's skip it in the for loop
    // i = treeLength - 1 because we aren't doing anything on level 0
    for (i = treeLength - 1; i > 0; ) {
        // get a count of all nodes on the layer
        const layerCount = Math.pow(2, level);
        // if i > half of the layerCount, then there are nodes on both sides
        const hasNodesOnBothSides = i > (layerCount / 2);
        // if nodes on both sides, the length increases by 2, else 1
        diameter += hasNodesOnBothSides ? 2 : 1
        // debuuuuuugggggg
        console.log(root.val, level, diameter)
        // lower i by the layerCount
        i = Math.max(0, i - layerCount)
        level += 1
    }
    return diameter;
};

var getBinaryTreeLength = function(root) {
    const leftExists = !!root.left;
    const rightExists = !!root.right;
    let diameter = Number(leftExists) + Number(rightExists);
    if (leftExists) {
        diameter += getBinaryTreeLength(root.left)
    }
    if (rightExists) {
        diameter += getBinaryTreeLength(root.right)
    }
    return diameter;
}
