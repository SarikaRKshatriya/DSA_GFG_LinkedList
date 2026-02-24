class Node {
    constructor(val) {
        this.data = val;
        this.next = null;
        this.prev = null;
    }
}

function reverse(curr) {
    
    // Base case: if the list is empty 
    // or we reach the end of the list
    if (curr === null) {
        return null;
    }

    // Swap the next and prev pointers
    const temp = curr.prev;
    curr.prev = curr.next;
    curr.next = temp;

    // If the previous node (after swap) is null,
    // this is the new head
    if (curr.prev === null) {
        return curr;
    }

    return reverse(curr.prev);
}

function printList(node) {
    let output = '';
    while (node !== null) {
        output += node.data;
        if(node.next !== null)
            output += " <-> ";
        node = node.next;
    }
    console.log(output.trim());
}

// Driver Code

const head = new Node(1);
head.next = new Node(2);
head.next.prev = head;
head.next.next = new Node(3);
head.next.next.prev = head.next;

const reversedHead = reverse(head);
printList(reversedHead);


//using 2 pointers
class Node {
    constructor(new_data) {
        this.data = new_data;
        this.next = null;
        this.prev = null;
    }
}

function reverse(head) {
    
    // If the list is empty or has only one node,
    // return the head as is
    if (head === null || head.next === null)
        return head;

    let prevNode = null;
    let currNode = head;

    // Traverse the list and reverse the links
    while (currNode !== null) {
        
        // Swap the next and prev pointers
        prevNode = currNode.prev;
        currNode.prev = currNode.next;
        currNode.next = prevNode;

        // Move to the next node in the original list 
        // (which is now previous due to reversal)
        currNode = currNode.prev;
    }

    return prevNode.prev;
}

function printList(node) {
    let output = "";
    while (node !== null) {
        output += node.data;
        if(node.next != null){
            output += " <-> ";
        }
        node = node.next;
    }
    console.log(output);
}

// Driver Code
let head = new Node(1);
head.next = new Node(2);
head.next.prev = head;
head.next.next = new Node(3);
head.next.next.prev = head.next;

head = reverse(head);
printList(head);