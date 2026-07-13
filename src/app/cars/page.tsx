import { getCarsAction } from "@/actions/carsActions";
import Cars from "@/components/Cars/Cars";

export default async function CarsPage() {
    const cars = await getCarsAction()
    
    return (
        <div>
            <Cars cars={cars}/>
        </div>
    );
}