import express from 'express';
import {createBudget, getAllBudgets, getBudgetById, updateBudget, deleteBudget} from '../Controllers/budgetController.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.use(requireAuth);

router.post("/", createBudget);
router.get("/", getAllBudgets);
router.get("/:id", getBudgetById);
router.put("/:id", updateBudget);
router.delete("/:id", deleteBudget);


export default router;
