import Joi from "joi";

export const carSchema = Joi.object({
  brand: Joi.string().min(2).required(),
  price: Joi.number().min(2).integer().required(),
  year: Joi.number()
    .integer()
    .min(1886)
    .max(new Date().getFullYear())
    .required(),
});

export type CarFormData = {
  brand: string;
  price: number;
  year: number;
};
