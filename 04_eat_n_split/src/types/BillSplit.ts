export type BillSplit = {
  billValue: number;
  myExpense: number;
  friendExpense: number;
  // billValue = myExpense + friendExpense
  // either I owe (myExpense) to my friend, or my friend owes (friendExpense) to me
  paidBy: "me" | "friend";
};
