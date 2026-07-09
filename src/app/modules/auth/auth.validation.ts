import { z } from "zod";

export const registerValidationSchema = z.object({
  body: z.object({
    name: z.string().min(3),

    email: z.string().email(),

    password: z.string().min(6),

    phone: z.string().optional(),

    role: z.enum(["CUSTOMER", "TECHNICIAN"]),
  }),
});





export const loginValidationSchema = z.object({
  body: z.object({
    email: z.string().email(),

    password: z.string().min(6),
  }),
});