import { z } from 'zod';

export const carSchema = z.object({
  brand: z.string().min(2, 'Brand must contain at least 2 characters'),
  price: z.coerce.number({error: 'Price must be a number', }).int('Price must be an integer').positive('Price must be greater than 0'),
  year: z.coerce.number({error: 'Year must be a number',}).int('Year must be an integer').min(1886, 'Year must be greater than or equal to 1886').max(new Date().getFullYear(), 'Year cannot be in the future'),
});

export type CarFormData = z.infer<typeof carSchema>;