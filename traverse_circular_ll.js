// JavaScript program to traverse a circular
// linked list

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

function printList(curr, head) {

    // return if list is empty
    if (head === null) return;
    
    console.log(curr.data);
    
    if (curr.next == head)
        return;
        
    printList(curr.next, head);

}

// Create a hard-coded linked list
// 11 -> 2 -> 56 -> 12
let head = new Node(11);
head.next = new Node(2);
head.next.next = new Node(56);
head.next.next.next = new Node(12);

head.next.next.next.next = head;

printList(head, head);

//iterative approach
// JavaScript program to traverse a circular
// linked list

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

function printList(head) {

    // return if list is empty
    if (head === null) return;

    let curr = head;
    do {
        console.log(curr.data + " ");
        curr = curr.next;

    } while (curr !== head);
    console.log();
}

// Create a hard-coded linked list
// 11 -> 2 -> 56 -> 12
let head = new Node(11);
head.next = new Node(2);
head.next.next = new Node(56);
head.next.next.next = new Node(12);

head.next.next.next.next = head;

printList(head);