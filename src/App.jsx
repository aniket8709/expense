import { useState } from "react";
import "./App.css";

function App() {
  // input states
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  // expense list
  const [expenses, setExpenses] = useState([]);

  // filter
  const [filter, setFilter] = useState("All");

  // add expense
  const addExpense = () => {
    if (title === "" || amount === "" || amount <= 0) {
      alert("Enter valid details");
      return;
    }

    const expense = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      category: category,
    };

    console.log("Adding expense:", expense);

    setExpenses([...expenses, expense]);

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  // delete expense
  const deleteExpense = (id) => {
    const newList = expenses.filter((e) => e.id !== id);
    setExpenses(newList);
  };

  // filter logic
  let filteredExpenses = expenses;
  if (filter !== "All") {
    filteredExpenses = expenses.filter(
      (e) => e.category === filter
    );
  }

  // total calculation (simple loop)
  let total = 0;
  for (let i = 0; i < filteredExpenses.length; i++) {
    total += filteredExpenses[i].amount;
  }

  return (
    <div className="container">
      <h2>Personal Expense Tracker</h2>

      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <button onClick={addExpense}>Add Expense</button>

      <hr />

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <h3>Total Spent: ₹{total}</h3>

      {filteredExpenses.length === 0 ? (
        <p>No expenses found</p>
      ) : (
        <ul>
          {filteredExpenses.map((e) => (
            <li key={e.id}>
              {e.title} - ₹{e.amount} ({e.category})
              <button onClick={() => deleteExpense(e.id)}>
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
