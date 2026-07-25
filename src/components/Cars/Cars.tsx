import { ICar } from "@/models/ICar"
import Car from "../Car/Car"
import Link from "next/link"

export type CarsProps = {
  cars: ICar[]
}

const Cars = ({ cars }: CarsProps) => {
  return (
    <>
      <div className="py-3 mb-6 flex items-center justify-between">
        <h1 className="mx-3 text-2xl font-semibold">Cars</h1>

        <Link
          href="/cars/create"
          className="mx-3 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
        >
          Add car
        </Link>
      </div>

      {cars.length === 0 ? (
        <p className="text-gray-500">Cars not found</p>
      ) : (
        <ul className="space-y-3">
          {cars.map((car) => (
            <Car key={car.id} car={car} />
          ))}
        </ul>
      )}
      </>
  );
};

export default Cars;