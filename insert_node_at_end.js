// A linked list node
class Node {
    constructor(x) {
        // Constructor to initialize a new node with data
        this.data = x;
        this.next = null;
    }
}

// Given the head of a list and an int, appends
// a new node at the end and returns the head.
function insertAtEnd(head, x) {
    // Create a new node
    let newNode = new Node(x);

    // If the Linked List is empty, make
    // the new node as the head and return
    if (head === null) {
        return newNode;
    }

    // Store the head reference in a temporary variable
    let last = head;

    // Traverse till the last node
    while (last.next !== null) {
        last = last.next;
    }

    // Change the next pointer of the last node 
    // to point to the new node
    last.next = newNode;

    // Return the head of the list
    return head;
}

// This function prints the contents 
// of the linked list starting from the head
function printList(node) {
    while (node !== null) {
        process.stdout.write(node.data.toString());
        if (node.next !== null) {
            process.stdout.write(" -> ");
        }
        node = node.next;
    }
    console.log();
}

// Driver code
function main() {
    // Create a hard-coded linked list:
    // 1 -> 2 -> 3 -> 4 -> 5
    let head = new Node(1);
    head.next = new Node(2);
    head.next.next = new Node(3);
    head.next.next.next = new Node(4);
    head.next.next.next.next = new Node(5);

    head = insertAtEnd(head, 6);

    printList(head);
}

main();