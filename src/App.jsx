import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");

  const addExpense = () => {
    if (!title || amount <= 0) {
      alert("Enter valid details");
      return;
    }

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        category,
      },
    ]);

    setTitle("");
    setAmount("");
    setCategory("Food");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((e) => e.category === filter);

  const totalAmount = filteredExpenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  return (
    <div className="container">
      <h2>💰 Personal Expense Tracker</h2>

      {/* Add Expense */}
      <div className="card">
        <input
          placeholder="Title"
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
      </div>

      {/* Filter */}
      <select
        className="filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      {/* Expense List */}
      {filteredExpenses.length === 0 ? (
        <p>No expenses found</p>
      ) : (
        filteredExpenses.map((e) => (
          <div key={e.id} className="expense">
            <span>
              {e.title} ({e.category})
            </span>
            <span>₹{e.amount}</span>
            <button onClick={() => deleteExpense(e.id)}>❌</button>
          </div>
        ))
      )}

      {/* Total */}
      <h3>Total Spent: ₹{totalAmount}</h3>
    </div>
  );
}

export default App;
