const Expense = require("../models/Expense");

const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    const numericAmount = Number(amount);

    if (!title || !category || !date || Number.isNaN(numericAmount)) {
      return res.status(400).json({ message: "All expense fields are required" });
    }

    const expense = await Expense.create({
      user: req.user.id,
      title,
      amount: numericAmount,
      category,
      date,
    });

    res.status(201).json({
      message: "Expense added successfully",
      expense,
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to add expense" });
  }
};

const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1, createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch expenses" });
  }
};

module.exports = {
  addExpense,
  getExpenses,
};
