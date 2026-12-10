import { axiosInstance } from "./axiosInstance";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "../types/auth";

export const registerUser = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  const { data } = await axiosInstance.post<AuthResponse>("/auth/register", payload);
  
  // Store token in localStorage
  if (data.token) {
    localStorage.setItem("token", data.token);
  }
  
  return data;
};

export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
  const { data } = await axiosInstance.post<AuthResponse>("/auth/login", payload);
  
  // Store token in localStorage
  if (data.token) {
    localStorage.setItem("token", data.token);
  }
  
  return data;
};

export const logoutUser = async (): Promise<void> => {
  // Remove token from localStorage
  localStorage.removeItem("token");
  
  await axiosInstance.post("/auth/logout");
};

export const getCurrentUser = async (): Promise<AuthResponse> => {
  const { data } = await axiosInstance.get<AuthResponse>("/auth/me");
  return data;
};
