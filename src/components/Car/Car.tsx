import { ICar } from "@/models/ICar"

export type CarProps = {
  car: ICar
}

const Car = ({ car }: CarProps) => {
  return (
    <li className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition">
      <p className="text-lg font-medium">{car.brand}</p>
      <p className="text-sm text-gray-600">Price: ${car.price}</p>
      <p className="text-sm text-gray-600">Year: {car.year}</p>
    </li>
  );
};

export default Car;