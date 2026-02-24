class Node {
    constructor(newData) {
        this.data = newData;
        this.next = null;
    }
}
 
function reverseList(head) {
 
    let curr = head;
    let prev = null;
    let next;
 
    // traverse all the nodes of Linked List
    while (curr !== null) {
        // store next
        next = curr.next;
 
        // reverse current node's next pointer
        curr.next = prev;
 
        // move pointers one position ahead
        prev = curr;
        curr = next;
    }
 
    return prev;
}
 
function printList(node) {
    let result = [];
    while (node !== null) {
        result.push(node.data);
        node = node.next;
    }
    console.log(result.join(" -> "));
}
 
// Driver Code

let head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(3);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(5);
 
head = reverseList(head);
printList(head);

//Using Recursion Method- O(n) Time and O(n) Space
class Node {
    constructor(new_data) {
        this.data = new_data;
        this.next = null;
    }
}
 
function reverseList(head) {
    if (head === null || head.next === null)
        return head;
 
    // reverse the rest of linked list
    let rest = reverseList(head.next);
 
    // make the current head as last node of
    // remaining linked list
    head.next.next = head;
 
    // update next of current head to null
    head.next = null;
 
    return rest;
}
 
function printList(node) {
    let result = [];
    while (node !== null) {
        result.push(node.data);
        node = node.next;
    }
    console.log(result.join(" -> "));
}
 
// Driver code
let head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(3);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(5);
 
head = reverseList(head);
printList(head);

//use stack
class Node {
    constructor(newData) {
        this.data = newData;
        this.next = null;
    }
}
 
function reverseList(head) {
    let stack = [];
    let temp = head;
 
    // push all nodes into stack
    while (temp !== null) {
        stack.push(temp);
        temp = temp.next;
    }
 
    // make the last node as new head of the linked list
    if (stack.length > 0) {
        head = stack.pop();
        temp = head;
 
        // pop all the nodes and append to the linked list
        while (stack.length > 0) {
            
            temp.next = stack.pop();
 
            temp = temp.next;
        }
 
        temp.next = null;
    }
 
    return head;
}
 
function printList(node) {
    let result = [];
    while (node !== null) {
        result.push(node.data);
        node = node.next;
    }
    console.log(result.join(" -> "));
}
 
// driver code
 
let head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(3);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(5);

head = reverseList(head);
printList(head);