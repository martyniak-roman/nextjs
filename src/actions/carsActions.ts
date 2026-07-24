import { ICar } from "@/models/ICar";
import { getAll } from "@/services/car.service";

export async function getCarsAction(): Promise<ICar[]> {
  return getAll();
}
