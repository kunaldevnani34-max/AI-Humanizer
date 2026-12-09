import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma";
import type { AuthTokenPayload, SafeUser } from "../types/auth.types";
import { AppError } from "../utils/appError";
import type { LoginInput, RegisterInput } from "../validators/auth.validator";

const SALT_ROUNDS = 10;

const getJwtSecret = (): string => {
  return process.env.JWT_SECRET || "dev_fallback_secret_change_me";
};

export const signAuthToken = (payload: AuthTokenPayload): string => {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" });
};

export const registerUser = async (
  input: RegisterInput
): Promise<{ user: SafeUser; token: string }> => {
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (existing) {
    throw new AppError("An account with this email already exists.", 409);
  }

  const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  const token = signAuthToken({
    userId: user.id,
    email: user.email,
    name: user.name,
  });

  return { user, token };
};

export const loginUser = async (
  input: LoginInput
): Promise<{ user: SafeUser; token: string }> => {
  const record = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!record) {
    throw new AppError("Invalid email or password.", 401);
  }

  const isMatch = await bcrypt.compare(input.password, record.passwordHash);
  if (!isMatch) {
    throw new AppError("Invalid email or password.", 401);
  }

  const user: SafeUser = {
    id: record.id,
    name: record.name,
    email: record.email,
    createdAt: record.createdAt,
  };

  const token = signAuthToken({
    userId: user.id,
    email: user.email,
    name: user.name,
  });

  return { user, token };
};

export const getUserById = async (userId: number): Promise<SafeUser> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new AppError("User account not found.", 404);
  }

  return user;
};
