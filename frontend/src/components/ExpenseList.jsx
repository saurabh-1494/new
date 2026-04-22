function ExpenseList({ expenses }) {
  if (!expenses.length) {
    return (
      <div className="panel empty-state">
        <h3>No expenses found</h3>
        <p>Add your first expense to see it here.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="list-header">
        <h3>Expense History</h3>
        <span>{expenses.length} entries</span>
      </div>
      <div className="expense-list">
        {expenses.map((expense) => (
          <article className="expense-item" key={expense._id}>
            <div>
              <h4>{expense.title}</h4>
              <p>
                {expense.category} • {new Date(expense.date).toLocaleDateString()}
              </p>
            </div>
            <strong>Rs. {Number(expense.amount).toFixed(2)}</strong>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ExpenseList;
