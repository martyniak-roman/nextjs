"use client";

import { CarFormData, carSchema } from "@/lib/schema";
import { carService } from "@/services/car.service";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Form from "next/form";
import { useForm } from "react-hook-form";

const FormComponent = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CarFormData>({
    resolver: zodResolver(carSchema) as any,
    defaultValues: {
      brand: "",
      price: 0,
      year: new Date().getFullYear(),
    },
  });

  const onSubmit = async (data: CarFormData) => {
    try {
      await carService.create(data as any);
      reset();
      router.push("/cars");
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-md rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">Create car</h2>

      <Form
        action="/cars"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <div>
          <label
            htmlFor="brand"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Brand
          </label>
          <input
            id="brand"
            type="text"
            {...register("brand")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
          {errors.brand && (
            <p className="mt-1 text-sm text-red-500">{errors.brand.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="price"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Price
          </label>
          <input
            id="price"
            type="number"
            {...register("price")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
          {errors.price && (
            <p className="mt-1 text-sm text-red-500">{errors.price.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="year"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Year
          </label>
          <input
            id="year"
            type="number"
            {...register("year")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
          {errors.year && (
            <p className="mt-1 text-sm text-red-500">{errors.year.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-black px-4 py-2 text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Create"}
        </button>
      </Form>
    </div>
  );
};

export default FormComponent;
