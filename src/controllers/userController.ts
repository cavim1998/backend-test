import { Request, Response } from "express";
import { createUserService, deleteUserService, getUserByIdServices, getUsersServices, updateUserService } from "../services/userService";

export const getUsersController = (req: Request, res: Response) => {
  const result = getUsersServices()
  res.status(200).send(result)
}

export const getUserByIdController = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = getUserByIdServices(id)
  res.status(200).send(result)
}

export const createUserController = (req: Request, res: Response) => {
  const result = createUserService(req.body)
  res.status(200).send(result)
}

export const updateUserController = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = updateUserService(id, req.body)
  res.status(200).send(result)
}

export const deleteUserController = (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const result = deleteUserService(id)
  res.status(200).send(result)
}