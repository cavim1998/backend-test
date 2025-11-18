import fs from 'fs'
import path from 'path'
import { ApiError } from "../utils/apiError"
import { ExpenseTypes, ExpenseBodyTypes } from '../types/expense'

const filePath = path.join(__dirname, '../../db.json')
const rawData = fs.readFileSync(filePath).toString()
const jsonRawData = JSON.parse(rawData)

export const getExpensesServices = () => {
  return jsonRawData.expense
}

export const getExpenseByIdServices = (id: number) => {
  const checkItem = jsonRawData.expense.find((item: ExpenseTypes) => item.id === id)

  if (!checkItem) {
    throw new ApiError('expense not found', 404)
  }

  return checkItem
}

export const createExpenseService = (body: ExpenseBodyTypes) => {
  if (body.type !== 'income' && body.type !== 'expense') {
    throw new ApiError('Type must income or expense', 400)
  }

  if (body.category !== 'salary' && body.category !== 'food' && body.category !== 'transport') {
    throw new ApiError('Category must salary, food or transport', 400)
  }

  jsonRawData.expense.push({
    id: jsonRawData.expense.length + 1,
    title: body.title,
    nominal: body.nominal,
    type: body.type,
    category: body.category,
    date: body.date
  })

  fs.writeFileSync(filePath, JSON.stringify(jsonRawData))

  return { message: 'create expense success' }
}

export const updateExpenseService = (id: number, body: Partial<ExpenseBodyTypes>) => {
  const checkIndex = jsonRawData.expense.findIndex((item: ExpenseTypes) => item.id === id)

  if (checkIndex === -1) {
    throw new ApiError('expense not found', 404)
  }

  jsonRawData.expense[checkIndex] = { ...jsonRawData.expense[checkIndex], ...body }

  fs.writeFileSync(filePath, JSON.stringify(jsonRawData))

  return { message: 'update expense success' }
}

export const deleteExpenseService = (id: number) => {
  const checkIndex = jsonRawData.expense.findIndex((item: ExpenseTypes) => item.id === id)

  if (checkIndex === -1) {
    throw new ApiError('expense not found', 404)
  }

  jsonRawData.expense.splice(checkIndex, 1)

  fs.writeFileSync(filePath, JSON.stringify(jsonRawData))

  return { message: 'delete expense success' }
}

export const getExpenseTotalByDateService = (startDate: string, endDate: string) => {
  const filterData: ExpenseTypes[] = jsonRawData.expense.filter((item: ExpenseTypes) => item.date >= startDate && item.date <= endDate)
  let result = 0

  for (const item of filterData) {
    result += item.nominal
  }

  return {
    data: filterData,
    total: result
  }
}

export const getExpenseTotalByCategoryService = (category: string) => {
  const filterData: ExpenseTypes[] = jsonRawData.expense.filter((item: ExpenseTypes) => item.category === category)
  let result = 0

  for (const item of filterData) {
    result += item.nominal
  }

  return result
}