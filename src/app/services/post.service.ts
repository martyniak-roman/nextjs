import {IPost} from "../models/IPost";
import { axiosInstance } from "./api.config";

export const getPosts= async (): Promise<IPost[]> => {
  try {
const response = await axiosInstance.get<IPost[]>("/posts");
    return response.data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
}

export const getPostById = async (id: number): Promise<IPost> => {
    try {
        const response = await axiosInstance.get<IPost>(`/posts/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching post by ID:', error);
        throw error;
    }
}