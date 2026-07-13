// TODO: Create a service for car operations
// TODO: Get all cars
// TODO: Create a car

import { CreateCarDto, ICar } from "@/models/ICar";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://bigbird.space/carsAPI/v1/cars';

export const carService = {
  async getAll(): Promise<ICar[]> {
    const res = await fetch(API_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error('Cannot fetch cars');
    return res.json();
  },

  async create(car: CreateCarDto): Promise<ICar> {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(car),
    });
    if (!res.ok) throw new Error('Cannot create car');
    return res.json();
  },
};