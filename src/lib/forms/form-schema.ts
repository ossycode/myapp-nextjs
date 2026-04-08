import { z } from "zod";

export { z };

export const requiredString = (label: string) =>
  z.string().trim().min(1, `${label} is required`);

export const emailSchema = z.email("Enter a valid email address");

export const optionalTrimmedString = z.string().trim().optional();

export const checkboxRequired = (message = "This field is required") =>
  z.boolean().refine((value) => value === true, { message });
