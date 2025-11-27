import { User } from "@prisma/client";
import prisma from "../config/prisma";
import { ApiError } from "../utils/apiError";
import { comparePassword, hashPassword } from "../utils/password";
import { sign } from "jsonwebtoken";

export const registerService = async (
  body: Pick<User, "name" | "email" | "password">
) => {
  // 1. cari dulu emailnya udah kepake atau belum
  const user = await prisma.user.findFirst({ where: { email: body.email } });

  // 2. kalo emailnya sudah kepake throw error
  if (user) throw new ApiError("email already exist", 400);

  // 3. hashing body.password
  const hashedPassword = await hashPassword(body.password);

  // 4. create data user baru berdasarkan isi body dan hasil hashing passwordnya
  await prisma.user.create({
    data: { ...body, password: hashedPassword },
  });

  return { message: "register success" };
};

export const loginService = async (body: Pick<User, "email" | "password">) => {
  const user = await prisma.user.findFirst({ where: { email: body.email } });

  if (!user) throw new ApiError("Invalid credentials", 400);

  const isPassValid = await comparePassword(body.password, user.password);

  if (!isPassValid) throw new ApiError("Invalid credentials", 400);

  const payload = { id: user.id, role: user.role };
  const accessToken = sign(payload, process.env.JWT_SECRET!, {
    expiresIn: "2h",
  });

  const { password, ...userWithoutPassword } = user;
  return {
    ...userWithoutPassword,
    accessToken,
  };
};
