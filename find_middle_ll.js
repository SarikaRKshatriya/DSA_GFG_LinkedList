// JavaScript program to find 
// middle of linked list

// Head of linked list
let head;

// Linked list node 
class Node {
    constructor(val) {
        this.data = val;
        this.next = null;
    }
}

// Function to print middle of 
// linked list
function printMiddle() {
    let slow_ptr = head;
    let fast_ptr = head;
    if (head != null) {
        while (fast_ptr != null &&
            fast_ptr.next != null) {
            fast_ptr = fast_ptr.next.next;
            slow_ptr = slow_ptr.next;
        }
        console.log("The middle element is [" +
            slow_ptr.data + "]");
    }
}

// Inserts a new Node at front of the list.
function push(new_data) {
    /* 1 & 2: Allocate the Node & 
              Put in the data */
    let new_node = new Node(new_data);

    // 3. Make next of new Node as head 
    new_node.next = head;

    // 4. Move the head to point to new Node
    head = new_node;
}

// This function prints contents of linked 
// list starting from the given node
function printList() {
    let tnode = head;
    let output = "";
    while (tnode != null) {
        output += tnode.data + "->";
        tnode = tnode.next;

    }
    console.log(output.trim() + "NULL");
}

for (i = 5; i > 0; --i) {
    push(i);
    printList();
    printMiddle();
}


//Initialize mid element as head and initialize a counter as 0. Traverse the list from head, while traversing increment the counter and change mid to mid->next whenever the counter is odd. So the mid will move only half of the total length of the list. 
// Javascript program to implement
// the above approach
//let head = null;

// Link list node
class Node {
    constructor(next, val) {
        this.data = val;
        this.next = next;
    }
}

// Function to get the middle of
// the linked list
function printMiddle(head) {
    let count = 0;
    let mid = head;

    while (head != null) {
        // Update mid, when 'count'
        // is odd number
        if ((count % 2) == 1)
            mid = mid.next;

        ++count;
        head = head.next;
    }

    // If empty list is provided
    if (mid != null)
        console.log("The middle element is [" +
            mid.data + "]");
}

function push(head_ref, new_data) {
    // Allocate node
    let new_node = new Node(head_ref,
        new_data);

    // Move the head to point to the new node
    head = new_node;
    return head;
}

// A utility function to print
// given linked list
function printList(ptr) {
    let output = "";
    while (ptr != null) {
        output += ptr.data + "->";
        ptr = ptr.next;
    }
    console.log(output.trim() + "NULL");
}

// Driver code
for (i = 5; i > 0; i--) {
    head = push(head, i);
    printList(head);
    printMiddle(head);
}
// This code contributed by gauravrajput1
