import { Request, Response } from "express"
import {
  createExpenseService,
  deleteExpenseService,
  getExpenseByIdServices,
  getExpensesServices,
  getExpenseTotalByCategoryService,
  getExpenseTotalByDateService,
  updateExpenseService
} from "../services/expenseService"
import dayjs from "dayjs"

export const getExpensesController = (req: Request, res: Response) => {
  const result = getExpensesServices()
  res.status(200).send(result)
}

export const getExpenseByIdController = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = getExpenseByIdServices(id)
  res.status(200).send(result)
}

export const createExpenseController = (req: Request, res: Response) => {
  const result = createExpenseService(req.body)
  res.status(200).send(result)
}

export const updateExpenseController = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = updateExpenseService(id, req.body)
  res.status(200).send(result)
}

export const deleteExpenseController = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = deleteExpenseService(id)
  res.status(200).send(result)
}

export const getExpenseByDateController = (req: Request, res: Response) => {
  const { startDate, endDate } = req.query
  const dateNow = dayjs().format('YYYY-MM-DD')
  const result = getExpenseTotalByDateService(startDate?.toString() || dateNow, endDate?.toString() || dateNow)
  res.status(200).send(result)
}

export const getExpenseByCategoryController = (req: Request, res: Response) => {
  const category = req.params.category
  const result = getExpenseTotalByCategoryService(category)
  res.status(200).send(result)
}