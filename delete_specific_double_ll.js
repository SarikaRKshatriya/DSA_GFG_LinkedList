// JavaScript Program to delete a node after a given node of
// doubly linked list

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

// Function to delete a node after a given node in doubly
// linked list
function deleteAfter(head, key) {
    let curr = head;

    // Iterate over Linked List to find the key
    while (curr !== null) {
        if (curr.data === key)
            break;
        curr = curr.next;
    }

    // If curr is null or curr.next is null, there is no
    // node to delete
    if (curr === null || curr.next === null)
        return head;

    // Node to be deleted
    let nodeToDelete = curr.next;

    // Update the next of the current node to the next of
    // the node to be deleted
    curr.next = nodeToDelete.next;

    // If the node to be deleted is not the last node,
    // update the previous pointer of the next node
    if (nodeToDelete.next !== null) {
        nodeToDelete.next.prev = curr;
    }

    return head;
}

function printList(head) {
    let curr = head;
    while (curr !== null) {
        console.log(curr.data + " ");
        curr = curr.next;
    }
    console.log();
}

// Create a hardcoded doubly linked list:
// 1 <-> 2 <-> 3 <-> 4
let head = new Node(1);
head.next = new Node(2);
head.next.prev = head;
head.next.next = new Node(3);
head.next.next.prev = head.next;
head.next.next.next = new Node(4);
head.next.next.next.prev = head.next.next;

head = deleteAfter(head, 2);
printList(head);

///// Javascript Program to delete node at a specific position
// in Doubly Linked List

class Node {
    constructor(data) {
        this.data = data;
        this.prev = null;
        this.next = null;
    }
}

// Function to delete a node at a specific position
// in the doubly linked list
function delPos(head, pos) {

    // If the list is empty
    if (head === null)
        return head;

    let curr = head;

    // Traverse to the node at the given position
    for (let i = 1; curr && i < pos; ++i) {
        curr = curr.next;
    }

    // If the position is out of range
    if (curr === null)
        return head;

    // Update the previous node's next pointer
    if (curr.prev) {
        curr.prev.next = curr.next;
    }

    // Update the next node's prev pointer
    if (curr.next) {
        curr.next.prev = curr.prev;
    }

    // If the node to be deleted is the head node
    if (head === curr) {
        head = curr.next;
    }

    // Deallocate memory for the deleted node
    // In JavaScript, garbage collection handles
    // this automatically

    return head;
}

function printList(head) {
    let curr = head;
    let result = [];
    while (curr !== null) {
        result.push(curr.data);
        curr = curr.next;
    }
    console.log(result.join(" "));
}

// Create a hardcoded doubly linked list:
// 1 <-> 2 <-> 3
let head = new Node(1);
head.next = new Node(2);
head.next.prev = head;
head.next.next = new Node(3);
head.next.next.prev = head.next;

head = delPos(head, 2);
printList(head);