import express from 'express';
import { addExpense, updateExpense, deleteExpense, getAllExpenses, getMonthlyExpensesTotal, getCategoryWiseExpenses, getExpenseById } from '../Controllers/expensesControler.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth);

router.post('/createExpenses', addExpense);
router.put('/expensesUpddate/:id', updateExpense);
router.delete('/deleteExpenses/:id', deleteExpense);
router.get('/getAllExpens', getAllExpenses);
router.get('/getMonthlyExe', getMonthlyExpensesTotal);
router.get('/getCategoryWise', getCategoryWiseExpenses);
router.get('/getsingleExpenses/:id', getExpenseById);

export default router;
