import { axiosInstance } from "./axiosInstance";
import type {
  HealthResponse,
  HumanizeRequest,
  HumanizeResponse,
} from "../types/humanize";

export const checkHealth = async (): Promise<HealthResponse> => {
  const { data } = await axiosInstance.get<HealthResponse>("/health");
  return data;
};

export const humanizeText = async (
  payload: HumanizeRequest
): Promise<HumanizeResponse> => {
  const { data } = await axiosInstance.post<HumanizeResponse>("/humanize", payload);
  return data;
};
