// import prisma from "../../config/prisma";
import { prisma } from "../../config/prisma";
import AppError from "../../errors/AppError";
import { hashPassword } from "../../utils/hashPassword";
import { TRegisterUser } from "./auth.interface";
import { comparePassword } from "../../utils/comparePassword";
import { generateToken } from "../../utils/generateToken";

const registerUser = async (payload: TRegisterUser) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: payload.email,
    },
  });

  if (existingUser) {
    throw new AppError(409, "Email already exists");
  }

  const hashedPassword = await hashPassword(payload.password);

  const user = await prisma.user.create({
    data: {
      ...payload,
      password: hashedPassword,
    },
  });

  const { password, ...userData } = user;

  return userData;
};

const loginUser = async (payload: { email: string; password: string }) => {
  const user = await prisma.user.findUnique({
    where: {
      email: payload.email,
    },
  });

  if (!user) {
    throw new AppError(404, "User not found");
  }

  const matched = await comparePassword(payload.password, user.password);

  if (!matched) {
    throw new AppError(401, "Invalid credentials");
  }

  const accessToken = generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  const { password, ...userData } = user;

  return {
    accessToken,
    user: userData,
  };
};

export const AuthService = {
  registerUser,
  loginUser,
};
