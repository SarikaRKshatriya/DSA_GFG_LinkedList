/*Delete every kth node from a circular linked list until only one node is left. Also, print the intermediate lists.

Examples:  

Input : n=4, k=2, list = 1->2->3->4
Output : 
1->2->3->4->1
1->2->4->1
2->4->2
2->2

Input : n=9, k=4, list = 1->2->3->4->5->6->7->8->9
Output :
1->2->3->4->5->6->7->8->9->1
1->2->3->4->6->7->8->9->1
1->2->3->4->6->7->8->1
1->2->3->6->7->8->1
2->3->6->7->8->2
2->3->6->8->2
2->3->8->2
2->3->2
2->2*/
// javascript program to delete every kth Node from 
// circular linked list.     /* structure for a Node */
    class Node {
        constructor(val) {
            this.data = val;
            this.next = null;
        }
    }

    /*
     * Utility function to print the circular linked list
     */
    function printList(head) {
        if (head == null)
            return;
        var temp = head;
        do {
            document.write(temp.data + "->");
            temp = temp.next;
        } while (temp != head);
        document.write(head.data+"<br/>");
    }

    /* Function to delete every kth Node */
    function deleteK(head_ref , k) {
        var head = head_ref;

        // If list is empty, simply return.
        if (head == null)
            return null;

        // take two pointers - current and previous
        var curr = head, prev = null;
        while (true) {

            // Check if Node is the only Node\
            // If yes, we reached the goal, therefore
            // return.
            if (curr.next == head && curr == head)
                break;

            // Print intermediate list.
            printList(head);

            // If more than one Node present in the list,
            // Make previous pointer point to current
            // Iterate current pointer k times,
            // i.e. current Node is to be deleted.
            for (i = 0; i < k; i++) {
                prev = curr;
                curr = curr.next;
            }

            // If Node to be deleted is head
            if (curr == head) {
                prev = head;
                while (prev.next != head)
                    prev = prev.next;
                head = curr.next;
                prev.next = head;
                head_ref = head;
            }

            // If Node to be deleted is last Node.
            else if (curr.next == head) {
                prev.next = head;
            } else {
                prev.next = curr.next;
            }
        }
        return head;
    }

    /*
     * Function to insert a Node at the end of a Circular linked list
     */
    function insertNode(head_ref , x) {
        // Create a new Node
        var head = head_ref;
        var temp = new Node(x);

        // if the list is empty, make the new Node head
        // Also, it will point to itself.
        if (head == null) {
            temp.next = temp;
            head_ref = temp;
            return head_ref;
        }

        // traverse the list to reach the last Node
        // and insert the Node
        else {
            var temp1 = head;
            while (temp1.next != head)
                temp1 = temp1.next;
            temp1.next = temp;
            temp.next = head;
        }
        return head;
    }

    /* Driver code */
    
        // insert Nodes in the circular linked list
        var head = null;
        head = insertNode(head, 1);
        head = insertNode(head, 2);
        head = insertNode(head, 3);
        head = insertNode(head, 4);
        head = insertNode(head, 5);
        head = insertNode(head, 6);
        head = insertNode(head, 7);
        head = insertNode(head, 8);
        head = insertNode(head, 9);

        var k = 4;

        // Delete every kth Node from the
        // circular linked list.
        head = deleteK(head, k);

// This code is contributed by todaysgaurav
