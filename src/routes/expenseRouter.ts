import express from "express"
import {
  createExpenseController,
  deleteExpenseController,
  getExpenseByCategoryController,
  getExpenseByDateController,
  getExpenseByIdController,
  getExpensesController,
  updateExpenseController
} from "../controllers/expenseController"

const router = express.Router()

router.get('/', getExpensesController)
router.get('/dates', getExpenseByDateController)
router.get('/category/:category', getExpenseByCategoryController)
router.get('/:id', getExpenseByIdController)
router.post('/', createExpenseController)
router.patch('/:id', updateExpenseController)
router.delete('/:id', deleteExpenseController)

export default router