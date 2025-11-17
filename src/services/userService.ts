import { ApiError } from "../utils/apiError"

const users = [
  { id: 1, name: 'budi' },
  { id: 2, name: 'joko' },
  { id: 3, name: 'siti' }
]

export const getUsersServices = () => {
  return users
}

export const getUserByIdServices = (id: number) => {
  const checkItem = users.find((user) => user.id === id)

  if (!checkItem) {
    throw new ApiError('user not found', 404)
  }

  return checkItem
}

export const createUserService = (body: { name: string }) => {
  users.push({
    id: users.length + 1,
    name: body.name
  })

  return { message: 'create user success' }
}

export const updateUserService = (id: number, body: Partial<{ name: string }>) => {
  const checkIndex = users.findIndex((user) => user.id === id)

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