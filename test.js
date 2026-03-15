const { ExpenseTracker, Expense } = require("./script")

test("adds expense", () => {

const tracker = new ExpenseTracker()
const exp = new Expense("Food", 10, "Eating")

tracker.addExpense(exp)

expect(tracker.expenses.length).toBe(1)

})

test("removes expense", () => {

const tracker = new ExpenseTracker()
const exp = new Expense("Food", 10, "Eating")

tracker.addExpense(exp)

tracker.removeExpense(exp.id)

expect(tracker.expenses.length).toBe(0)

})

test("calculates total", () => {

const tracker = new ExpenseTracker()

tracker.addExpense(
new Expense("Food", 10, "Eating"),
new Expense("Taxi", 20, "Transport")
)

expect(tracker.getTotal()).toBe(30)

})

test("filters category", () => {

const tracker = new ExpenseTracker()

tracker.addExpense(
new Expense("Food", 10, "Eating"),
new Expense("Taxi", 20, "Transport")
)

const result = tracker.filterByCategory("Eating")

expect(result.length).toBe(1)

})