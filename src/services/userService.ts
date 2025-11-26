import prisma from "../config/prisma"
import { ApiError } from "../utils/apiError"
import { PaginationQueryParams } from "../types/pagination"
import { Prisma, User } from "@prisma/client"

export interface GetUsersQuery extends PaginationQueryParams {
  search?: string
}

export const getUsersServices = async (query: GetUsersQuery) => {
  const { page, take, sortBy, sortOrder, search } = query

  const whereClause: Prisma.UserWhereInput = {}

  if (search) {
    whereClause.name = { contains: search, mode: 'insensitive' }
  }

  const users = await prisma.user.findMany({
    where: whereClause, // like
    take, // limit
    skip: (page - 1) * take, // offset
    orderBy: { [sortBy]: sortOrder },
    include: { addresses: true }
    // include: {addresses: { select: {label: true, street: true} }}
  })

  const total = await prisma.user.count({where: whereClause})

  return {
    data: users,
    meta: {
      page,
      take,
      total
    }
  }
  // const query = 'select * from users'
  // const { rows } = await db.query<User>(query)
  // return rows
}

export const getUserByIdServices = async (id: number) => {
  const user = await prisma.user.findFirst({
    where: { id }
  })

  if (!user) {
    throw new ApiError('user not found', 404)
  }

  return user
  // const query = `select * from users where id = ${id}`
  // const { rows } = await db.query<User>(query)

  // if (!rows.length) {
  //   throw new ApiError('user not found', 404)
  // }

  // return rows[0]
}

export const createUserService = async (body: User) => {
  await prisma.$transaction(async (tx) => {
    // process 1
    const newUser = await tx.user.create({
      data: body
    })

    // process 2
    await tx.address.create({
      data: {
        label: 'rumah jkt',
        city: 'jkt',
        street: 'jl. jkt',
        userId: newUser.id
      }
    })
  })

  return { message: 'create user success' }
  // const query = `insert into users (name) values ($1)`
  // await db.query<User>(query, [body.name])
  // return { message: 'create user success' }
}

export const updateUserService = async (id: number, body: Partial<{ name: string }>) => {
  await getUserByIdServices(id)

  await prisma.user.update({
    where: { id },
    data: body
  })
  
  // const exinstingUser = await getUserByIdServices(id)
  // const updatedName = body.name ?? exinstingUser.name
  
  // const query = `update users set name = $1 where id = $2`
  // await db.query<User>(query, [updatedName, id])
  return { message: 'update user success' }
}

export const deleteUserService = async (id: number) => {
  await getUserByIdServices(id)

  await prisma.user.delete({
    where: { id }
  })
  // const query = `delete from users where id = $1`
  // await db.query<User>(query, [id])
  return { message: 'delete user success' }
}