import { Request, Response } from "express";
import {
  createUserService,
   deleteUserService,
   getUserByIdServices,
   GetUsersQuery,
   getUsersServices,
   updateUserService
} from "../services/userService";

export const getUsersController = async (req: Request, res: Response) => {
  const query: GetUsersQuery = {
    page: parseInt(req.query.page as string) || 1,
    take: parseInt(req.query.take as string) || 3,
    sortBy: req.query.sortBy as string || 'createdAt',
    sortOrder: req.query.sortOrder as string || 'desc',
    search: req.query.search as string || ''
  }
  const result = await getUsersServices(query)
  res.status(200).send(result)
}

export const getUserByIdController = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = await getUserByIdServices(id)
  res.status(200).send(result)
}

export const createUserController = async (req: Request, res: Response) => {
  const result = await createUserService(req.body)
  res.status(200).send(result)
}

export const updateUserController = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = await updateUserService(id, req.body)
  res.status(200).send(result)
}

export const deleteUserController = async (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = await deleteUserService(id)
  res.status(200).send(result)
}