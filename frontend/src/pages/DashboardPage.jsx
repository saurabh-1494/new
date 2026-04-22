import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import { addExpense, getExpenses } from "../lib/api";

function DashboardPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const [expenses, setExpenses] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [loadingExpenses, setLoadingExpenses] = useState(true);
  const [savingExpense, setSavingExpense] = useState(false);
  const [error, setError] = useState("");

  const loadExpenses = async () => {
    try {
      setError("");
      const data = await getExpenses(token);
      setExpenses(data);
    } catch (err) {
      if (err.message.toLowerCase().includes("token")) {
        localStorage.clear();
        navigate("/login");
        return;
      }
      setError(err.message);
    } finally {
      setLoadingExpenses(false);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleAddExpense = async (expenseData) => {
    try {
      setSavingExpense(true);
      setError("");
      await addExpense(expenseData, token);
      await loadExpenses();
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingExpense(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const filteredExpenses = useMemo(() => {
    if (categoryFilter === "All") {
      return expenses;
    }

    return expenses.filter((expense) => expense.category === categoryFilter);
  }, [categoryFilter, expenses]);

  const categories = useMemo(
    () => ["All", ...new Set(expenses.map((expense) => expense.category))],
    [expenses]
  );

  const totalExpense = useMemo(
    () => filteredExpenses.reduce((sum, expense) => sum + Number(expense.amount), 0),
    [filteredExpenses]
  );

  return (
    <div className="dashboard-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Expense Overview</p>
          <h1>{user ? `${user.name}'s Dashboard` : "Dashboard"}</h1>
          <p className="subtitle">Track daily spending, review categories, and stay in control.</p>
        </div>
        <button className="secondary-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <section className="stats-grid">
        <div className="panel stat-card">
          <span>Total Expenses</span>
          <strong>Rs. {totalExpense.toFixed(2)}</strong>
        </div>
        <div className="panel stat-card">
          <span>Categories</span>
          <strong>{Math.max(categories.length - 1, 0)}</strong>
        </div>
        <div className="panel stat-card">
          <span>Records</span>
          <strong>{filteredExpenses.length}</strong>
        </div>
      </section>

      <section className="dashboard-grid">
        <div>
          <ExpenseForm onSubmit={handleAddExpense} loading={savingExpense} />
        </div>

        <div className="panel filter-panel">
          <div className="list-header">
            <h3>Filter by Category</h3>
          </div>
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </section>

      {error ? <p className="error-text dashboard-error">{error}</p> : null}

      {loadingExpenses ? (
        <div className="panel empty-state">
          <p>Loading expenses...</p>
        </div>
      ) : (
        <ExpenseList expenses={filteredExpenses} />
      )}
    </div>
  );
}

export default DashboardPage;
