'use client'

import { CarFormData, carSchema } from "@/lib/schema";
import { carService } from "@/services/car.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form"

const FormComponent = () => {
    const router = useRouter();

    const { register, handleSubmit, reset, formState: { errors, isSubmitting },} = useForm<CarFormData>({
    resolver: zodResolver(carSchema) as any,
    defaultValues: {
      brand: '',
      price: 0,
      year: new Date().getFullYear(),
    },
  });

  const onSubmit = async (data: CarFormData) => {
  try {
    await carService.create(data as any);
    reset();
    router.push('/cars');
    router.refresh();
  } catch (error) {
    console.error(error);
  }
};

   return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="brand">Brand</label>
        <input
          id="brand"
          type="text"
          {...register('brand')}
        />
        {errors.brand && <p>{errors.brand.message}</p>}
      </div>

      <div>
        <label htmlFor="price">Price</label>
        <input
          id="price"
          type="number"
          {...register('price')}
        />
        {errors.price && <p>{errors.price.message}</p>}
      </div>

      <div>
        <label htmlFor="year">Year</label>
        <input
          id="year"
          type="number"
          {...register('year')}
        />
        {errors.year && <p>{errors.year.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Create'}
      </button>
    </form>
  );
};

export default FormComponent;