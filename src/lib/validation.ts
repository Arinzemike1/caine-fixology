import { z } from "zod";
import { getCategory } from "@/config/categories";

export const personalSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name").max(80, "That name is too long"),
  lastName: z.string().trim().min(1, "Enter your last name").max(80, "That name is too long"),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")).pipe(z.string().max(200)),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s\-().]{6,22}$/, "Enter a valid phone number, e.g. 0803 123 4567"),
});

export const repairSchema = z.object({
  item: z.string().refine((slug) => Boolean(getCategory(slug)), "Choose what you'd like fixed"),
  model: z.string().trim().min(2, "Tell us the brand and model").max(120, "Keep this under 120 characters"),
  year: z.string().trim().max(40, "Keep this short, e.g. 2021").optional().default(""),
  description: z
    .string()
    .trim()
    .min(20, "Please describe the problem in a little more detail (at least 20 characters)")
    .max(2000, "Please keep this under 2,000 characters"),
  agree: z.literal("on", { error: "Please accept the Terms and Privacy Policy to continue" }),
});

export const requestSchema = personalSchema.extend(repairSchema.shape);

export type RequestInput = z.infer<typeof requestSchema>;
export type FieldName = keyof RequestInput;
export type FieldErrors = Partial<Record<FieldName, string>>;

export const PERSONAL_FIELDS = Object.keys(personalSchema.shape) as FieldName[];

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as FieldName | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
