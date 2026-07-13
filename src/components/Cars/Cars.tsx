import { ICar } from "@/models/ICar"
import Car from "../Car/Car"
import Link from "next/link"

export type CarsProps = {
  cars: ICar[]
}

const Cars = ({ cars }: CarsProps) => {
  return (
   <main>
      <div className="flex justify-between">
        <h1>Cars</h1>
        <Link href="/cars/create">Add car</Link>
      </div>

      {cars.length === 0 ? (
        <p>Cars not found</p>
      ) : (
        <ul>
          {cars.map((car) => (
            <Car key={car.id} car={car} />
          ))}
        </ul>
      )}
    </main>
  );
}


export default Cars