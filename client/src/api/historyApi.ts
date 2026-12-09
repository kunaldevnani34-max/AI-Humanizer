import { axiosInstance } from "./axiosInstance";
import type { HistoryListResponse } from "../types/humanize";

export const fetchHistory = async (): Promise<HistoryListResponse> => {
  const { data } = await axiosInstance.get<HistoryListResponse>("/history");
  return data;
};

export const deleteHistoryItem = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/history/${id}`);
};
