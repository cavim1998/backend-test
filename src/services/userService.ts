import { ApiError } from "../utils/apiError"
import fs from 'fs'
import path from 'path'
import { User } from "../types/user"

const users = [
  { id: 1, name: 'budi' },
  { id: 2, name: 'joko' },
  { id: 3, name: 'siti' }
]

const filePath = path.join(__dirname, '../../db.json')
const rawData = fs.readFileSync(filePath).toString()

export const getUsersServices = () => {
  return JSON.parse(rawData).users
}

export const getUserByIdServices = (id: number) => {
  const checkItem = users.find((user) => user.id === id)

  if (!checkItem) {
    throw new ApiError('user not found', 404)
  }

  return checkItem
}

export const createUserService = (body: { name: string }) => {
  const result = JSON.parse(rawData)

  result.users.push({
    id: result.users.length + 1,
    name: body.name
  })

  fs.writeFileSync(filePath, JSON.stringify(result))

  return { message: 'create user success' }
}

export const updateUserService = (id: number, body: Partial<{ name: string }>) => {
  const checkIndex = users.findIndex((user: User) => user.id === id)

  if (checkIndex === -1) {
    throw new ApiError('user not found', 404)
  }

  users[checkIndex] = { ...users[checkIndex], ...body }

  return { message: 'update user success' }
}

export const deleteUserService = (id: number) => {
  const checkIndex = users.findIndex((user) => user.id === id)

  if (checkIndex === -1) {
    throw new ApiError('user not found', 404)
  }

  users.splice(checkIndex, 1)

  return { message: 'delete user success' }
}