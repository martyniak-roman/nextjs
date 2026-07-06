import { IUser } from "../models/IUser";
import { axiosInstance } from "./api.config";

export const getUsers = async (): Promise<IUser[]> => {
  try {
const response = await axiosInstance.get<IUser[]>("/users");
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}

export const getUserById = async (id: number): Promise<IUser> => {
    try {
        const response = await axiosInstance.get<IUser>(`/users/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching user by ID:', error);
        throw error;
    }
}