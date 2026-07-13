import { ICar } from "@/models/ICar";
import { carService } from "@/services/car.service";

export async function getCarsAction(): Promise<ICar[]> {
  return carService.getAll();
}