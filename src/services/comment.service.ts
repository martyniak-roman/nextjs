import { IComment } from "../models/IComment";
import { axiosInstance } from "./api.config";

export const getComments = async (): Promise<IComment[]> => {
  try {
const response = await axiosInstance.get<IComment[]>("/comments");
    return response.data;
  } catch (error) {
    console.error("Error fetching comments:", error);
    throw error;
  }
}

export const getCommentsById = async (id: string): Promise<IComment> => {
    try {
        const response = await axiosInstance.get<IComment>(`/comments/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching comment by ID:', error);
        throw error;
    }
}