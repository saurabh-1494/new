const express = require("express");
const { addExpense, getExpenses } = require("../controllers/expenseController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/expense", authMiddleware, addExpense);
router.get("/expenses", authMiddleware, getExpenses);

module.exports = router;
