// Javascript program to sort link list
// using insertion sort
let head = null;
let sorted = null;

class node {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

function push(val) {
    // Allocate node 
    let newnode = new node(val);

    // Link the old list off the 
    // new node 
    newnode.next = head;

    // Move the head to point to 
    // the new node 
    head = newnode;
}

// Function to sort a singly linked list 
// using insertion sort
function insertionSort(headref) {
    // Initialize sorted linked list
    let sorted = null;
    let current = headref;

    // Traverse the given linked list 
    // and insert every node to sorted
    while (current != null) {
        // Store next for next iteration
        let next = current.next;

        // Insert current in sorted 
        // linked list
        sortedInsert(current);

        // Update current
        current = next;
    }
    // Update head_ref to point to 
    // sorted linked list
    head = sorted;
}

/* Function to insert a new_node in a Linked List.
   Note that this function expects a pointer to 
   head_ref as this can modify the head of the 
   input linked list (similar to push()) */
function sortedInsert(newnode) {
    // Special case for the head end 
    if (sorted == null ||
        sorted.val >= newnode.val) {
        newnode.next = sorted;
        sorted = newnode;
    }
    else {
        let current = sorted;

        /* Locate the node before the point 
           of insertion */
        while (current.next != null &&
            current.next.val < newnode.val) {
            current = current.next;
        }
        newnode.next = current.next;
        current.next = newnode;
    }
}

// Function to print linked list 
function printlist(head) {
    while (head != null) {
        console.log(head.val);
        head = head.next;
    }
}

// Driver code 
push(5);
push(20);
push(4);
push(3);
push(30);
console.log("Linked List before Sorting..");
printlist(head);
insertionSort(head);
console.log("LinkedList After sorting");
printlist(sorted);
// This code is contributed by aashish1995