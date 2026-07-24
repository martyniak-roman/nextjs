import { ICar } from "@/models/ICar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://bigbird.space/carsAPI/v1/cars";

export async function getAll(): Promise<ICar[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Cannot fetch cars");
  return res.json();
}

export async function create(car: ICar): Promise<ICar> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(car),
  });
  if (!res.ok) throw new Error("Cannot create car");
  return res.json();
}
