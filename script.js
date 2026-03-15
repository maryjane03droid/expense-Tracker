class Expense {
constructor(description, amount, category) {
this.description = description
this.amount = Number(amount)
this.category = category
this.id = Date.now()
}
}

class ExpenseTracker {

constructor() {
this.expenses = JSON.parse(localStorage.getItem("expenses")) || []
}

save() {
localStorage.setItem("expenses", JSON.stringify(this.expenses))
}

addExpense(...newExpenses) {   // rest operator
this.expenses = [...this.expenses, ...newExpenses] // spread
this.save()
}

removeExpense(id) {
this.expenses = this.expenses.filter(exp => exp.id !== id)
this.save()
}

getTotal() {
return this.expenses.reduce((sum, { amount }) => sum + amount, 0) // destructuring
}

filterByCategory(category) {
if (category === "all") return this.expenses
return this.expenses.filter(exp => exp.category === category)
}

}

const tracker = new ExpenseTracker()

const description = document.getElementById("description")
const amount = document.getElementById("amount")
const category = document.getElementById("category")
const addBtn = document.getElementById("addBtn")
const expenseList = document.getElementById("expenseList")
const totalDisplay = document.getElementById("total")
const filter = document.getElementById("filter")

function render(expenses = tracker.expenses) {

expenseList.innerHTML = ""

expenses.map(({ description, amount, category, id }) => {

const li = document.createElement("li")

li.innerHTML = `
${description} - $${amount} (${category})
<button onclick="deleteExpense(${id})">X</button>
`

expenseList.appendChild(li)

})

totalDisplay.textContent = tracker.getTotal()

}

addBtn.addEventListener("click", () => {

const exp = new Expense(
description.value,
amount.value,
category.value
)

tracker.addExpense(exp)

description.value = ""
amount.value = ""
category.value = ""

render()

})

function deleteExpense(id) {
tracker.removeExpense(id)
render()
}

filter.addEventListener("change", () => {
render(tracker.filterByCategory(filter.value))
})

render()