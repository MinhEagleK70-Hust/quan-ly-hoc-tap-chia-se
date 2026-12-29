// Đề 2025.2, đề 3b (tiếng Anh). Tiêu đề trong đề ghi "MID-TERM EXAMINATION". Bỏ câu 18 vì các phương án không khớp với cách cài đặt nào rõ ràng.
STUDY.exam('ET2101E', {id: '20252b', name: 'Đề giữa kỳ 2025.2, đề 3b (tiếng Anh)', min: 55, file: '20252-Đề3b-ET4-Final.docx', note: 'Đề gốc gồm 30 câu trắc nghiệm và 2 câu tự luận. Hai câu tự luận nằm ở mục Tự luận.'}, [
{n: 1, t: 'bst', q: `Construct an AVL tree from the sequence: 10, 20, 30. What rotation is required?`, a: ['RR Rotation', 'LL Rotation', 'LR Rotation', 'RL Rotation'], k: 0, e: `Cây lệch phải-phải tại nút 10. Quay trái một lần, 20 lên làm gốc.`, r: ['S09', 14, 14]},
{n: 2, t: 'arr', q: `An array int B[20][5] is stored in Row-Major order. If the base address is 1000 and sizeof(int) = 4, what is the address of B[18][4] (indices start at 0)?`, a: ['1360', '1376', '1400', '1424'], k: 1, e: `Chỉ số từ 0: 1000 + 4·(18·5 + 4) = 1000 + 376 = 1376.`, r: ['S03', 10, 17]},
{n: 3, t: 'bst', q: `In a binary search tree (BST), the value of the root node is 50. In which sub-tree will the value 45 be inserted?`, a: ['It cannot be inserted', 'As a new root', 'Right sub-tree', 'Left sub-tree'], k: 3, e: `45 < 50 nên đi sang cây con trái.`, r: ['S06', 51, 57]},
{n: 4, t: 'bst', q: `An AVL tree is created from the sequence {42, 43, 58, 59, 60}. After all insertions and necessary rotations, what is the root of the final tree?`, a: ['42', '58', '59', '43'], k: 3, e: `Chèn 58: quay trái tại 42, gốc là 43. Chèn 60: quay trái tại 58, 59 lên thay. Gốc vẫn là 43.`, r: ['S09', 14, 14]},
{n: 5, t: 'tree', q: `How many NULL pointers exist in a binary tree with N nodes?`, a: ['2N', 'N + 1', 'N - 1', 'N'], k: 1, e: `Có 2N con trỏ, N − 1 con trỏ trỏ tới các nút không phải gốc. Còn N + 1.`, r: ['S06', 45, 45]},
{n: 6, t: 'll', q: `The elements 37, 12, 100, 68 are inserted at the end of a singly linked list H, in this order. After executing PNode result = FindNode(H); what is result->info?`, c: `PNode FindNode(LinkedList H) {
  if (H == NULL) return NULL;
  PNode p = H;
  PNode curr = H->next;
  while (curr != NULL) {
    if (curr->info > p->info) { p = curr; }
    curr = curr->next;
  }
  return p;
}`, a: ['100', '68', '12', '37'], k: 0, e: `Hàm giữ lại nút có giá trị lớn nhất.`, r: ['S04', 18, 18]},
{n: 7, t: 'arr', q: `Given a 1D array A[1...N], the address of A[i] using base address A₀ and element size c is:`, a: ['A₀ + (i/c)', 'A₀ + c×(i−1)', 'A₀ + c×(i+1)', 'A₀ + c×i'], k: 1, e: `Chỉ số bắt đầu từ 1 nên có i − 1 phần tử đứng trước A[i].`, r: ['S03', 5, 7]},
{n: 8, t: 'sq', q: `Convert the infix expression (A + B) * C to Postfix:`, a: ['ABC+*', 'AB+C*', '*+ABC', '+AB*C'], k: 1, e: `Tính A + B trước: AB+, rồi nhân C: AB+C*.`, r: ['S06', 73, 74]},
{n: 9, t: 'rec', q: `Given a set of n numbers and a target value, determine whether there exists a subset whose sum equals that value. What is the complexity of the algorithm using standard backtracking?`, a: ['O(n²)', 'O(2ⁿ)', 'O(log n)', 'O(n)'], k: 1, e: `Mỗi số có hai lựa chọn: lấy hoặc không lấy.`, r: ['S05', 29, 37]},
{n: 10, t: 'rec', q: `What is the result of the recursive function calc(3, 2)?`, c: `int calc(int x, int y) {
  if (y == 0) return 1;
  else return x * calc(x, y - 1);
}`, a: ['5', '8', '6', '9'], k: 3, e: `Hàm tính x mũ y: 3² = 9.`, r: ['S05', 11, 19]},
{n: 11, t: 'sq', q: `If a circular queue has MAX = 6, front = 4, and rear = 1, how many elements are currently in the queue?`, a: ['2', '4', '3', '5'], k: 1, e: `Các ô có dữ liệu: 4, 5, 0, 1. Công thức (rear − front + MAX) mod MAX + 1 = 4.`, r: ['S04', 28, 32]},
{n: 12, t: 'bst', q: `Construct the BST from {45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81}. What is the result of func(P) where P is the node 39?`, c: `int func(struct node *tree) {
  int lefth, righth;
  if (tree == NULL) return 0;
  else {
    lefth = func(tree->left);
    righth = func(tree->right);
    if (lefth > righth) return (lefth + 1);
    else return (righth + 1);
  }
}`, a: ['3', '4', '5', '6'], k: 1, e: `Hàm tính số mức của cây con. Đường dài nhất từ 39: 39 → 12 → 34 → 32, gồm 4 nút.`, r: ['S06', 17, 57]},
{n: 13, t: 'bst', q: `In a Binary Search Tree, if you delete a node with two children, it is typically replaced by its:`, a: ['In-order successor', 'Left child', 'Root node', 'Sibling node'], k: 0, e: `Nút kế tiếp theo thứ tự giữa là nút nhỏ nhất của cây con phải. Slide cũng cho phép lấy nút lớn nhất của cây con trái.`, r: ['S06', 58, 61]},
{n: 14, t: 'rec', q: `In the "Tower of Hanoi" for N = 3 disks, how many total moves are required?`, a: ['3', '15', '8', '7'], k: 3, e: `2³ − 1 = 7.`, r: ['S05', 24, 27]},
{n: 15, t: 'sq', q: `If a stack is used to reverse the word "RECURSION", what is the 3rd element to be popped?`, a: ['I', 'R', 'S', 'O'], k: 0, e: `Thứ tự lấy ra: N, O, I, …`, r: ['S03', 38, 43]},
{n: 16, t: 'bst', q: `The process of restoring the balance in an AVL tree after insertion is called:`, a: ['Hashing', 'Traversal', 'Rotation', 'Backtracking'], k: 2, e: `Phép quay đổi lại vài con trỏ mà vẫn giữ thứ tự khóa của cây tìm kiếm.`, r: ['S09', 14, 14]},
{n: 17, t: 'sq', q: `Which of the following is a real-world application of a Stack?`, a: ['Storing hierarchical organizational charts.', 'Finding the shortest path between two cities.', "Managing a printer's shared resource queue.", 'Tracking the sequence of web pages in a browser (Back button).'], k: 3, e: `Trang vừa xem sau cùng được quay lại đầu tiên.`, r: ['S03', 38, 38]},
{n: 19, t: 'rec', q: `What is the value of func(4)?`, c: `int func(int n) {
  if (n <= 1) return 1;
  else return n + func(n - 1);
}`, a: ['24', '10', '4', '7'], k: 1, e: `4 + 3 + 2 + 1 = 10.`, r: ['S05', 11, 19]},
{n: 20, t: 'arr', q: `What is the Big O complexity of accessing the element in a sequential array?`, a: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], k: 1, e: `Địa chỉ tính trực tiếp từ chỉ số.`, r: ['S03', 5, 7]},
{n: 21, t: 'sq', q: `If a circular queue with MAX = 5 has front = 0 and rear = 4, what is its state?`, a: ['Full', 'Normal', 'Underflow', 'Empty'], k: 0, e: `Các ô 0 đến 4 đều có dữ liệu: (rear + 1) mod MAX = front.`, r: ['S04', 28, 32]},
{n: 22, t: 'rec', q: `What happens to the stack when a function calls itself in recursion?`, a: ["The current function's local variables and return address are pushed onto the system stack.", 'The stack is cleared to make room for the new call.', 'The program immediately terminates with an error.', "The function's code is duplicated in memory."], k: 0, e: `Kết quả trung gian phải được cất lại để dùng ở giai đoạn quay lui.`, r: ['S05', 16, 19]},
{n: 23, t: 'cx', q: `What is the Big O complexity of the following code snippet?`, c: `for (i = 0; i < n; i++) {
  for (j = 1; j < n; j *= 2) { printf("%d", j); }
}`, a: ['O(log n)', 'O(n²)', 'O(n)', 'O(n log n)'], k: 3, e: `Vòng ngoài n lần, vòng trong log₂n lần.`, r: ['S02', 10, 10]},
{n: 24, t: 'bst', q: `If we build a BST by inserting elements {12, 7, 9, 10, 22, 24}, what is the Pre-order traversal?`, a: ['10, 9, 7, 24, 22, 12', '12, 7, 9, 10, 24, 22', '7, 9, 10, 12, 22, 24', '12, 7, 9, 10, 22, 24'], k: 3, e: `Gốc 12; nhánh trái 7 → 9 → 10; nhánh phải 22 → 24.`, r: ['S06', 37, 57]},
{n: 25, t: 'bst', q: `After inserting 15 into an AVL tree initially containing the values 10 and 20, where 20 is the root node, what is the balance factor of the root node?`, a: ['2', '-1', '0', '1'], k: 2, e: `Nút 20 lệch kiểu trái-phải, quay kép đưa 15 lên gốc với hai con 10 và 20. Hai bên cao bằng nhau.`, r: ['S09', 14, 14]},
{n: 26, t: 'bst', q: `Which traversal of a Binary Search Tree (BST) produces a sorted list of elements in ascending order?`, a: ['Post-order', 'Level-order', 'Pre-order', 'In-order'], k: 3, e: `Trái, gốc, phải: khóa nhỏ hơn luôn được thăm trước.`, r: ['S06', 52, 52]},
{n: 27, t: 'rec', q: `A recursive definition must have a basic rule (base case) primarily to:`, a: ['Allocate memory for the stack.', 'Serve as a stopping point to prevent infinite recursion.', 'Increase the problem size.', 'Perform the inductive step.'], k: 1, e: `Không có trường hợp cơ sở thì lời gọi lặp mãi cho tới khi tràn ngăn xếp.`, r: ['S05', 5, 5]},
{n: 28, t: 'sq', q: `A stack S is initially empty. Perform the following: Push(10), Push(20), Pop(), Push(30), Push(40), Pop(). What is the current element at the Top?`, a: ['30', '40', '20', '10'], k: 0, e: `Còn lại 10, 30; đỉnh là 30.`, r: ['S03', 38, 43]},
{n: 29, t: 'tree', q: `General Tree: A is the root with children B, C, D (left to right). B has children E, F. If this tree is converted into an equivalent binary tree, what is its In-order traversal?`, a: ['E, B, F, A, C, D', 'E, F, B, C, D, A', 'B, E, F, C, D, A', 'A, B, E, F, C, D'], k: 1, e: `Sau khi chuyển: A có con trái B; B có con trái E, con phải C; E có con phải F; C có con phải D. Duyệt giữa: E F B C D A, trùng với duyệt sau của cây tổng quát.`, r: ['S06', 67, 71]},
{n: 30, t: 'arr', q: `In C, if int A starts at address 2000 and sizeof(int) = 4, what is the address of A[3]?`, a: ['2004', '2003', '2000', '2012'], k: 3, e: `2000 + 3·4 = 2012.`, r: ['S03', 5, 14]},
]);
