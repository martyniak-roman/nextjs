import { ICar } from "@/models/ICar"

export type CarProps = {
  car: ICar
}

const Car = ({ car }: CarProps) => {
  return (
    <div>
        <p>{car.brand}</p>
        <p>{car.price}</p>
        <p>{car.year}</p>
    </div>
  )
}

export default Car