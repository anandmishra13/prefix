import { z } from "zod";

export const systemFieldsSchema = z.object({
  productNo: z
    .string()
    .regex(/^(0[1-9]|[1-9][0-9])$/, "Must be two digits from 01 to 99"),
  unitId: z
    .string()
    .refine((val) => /^\d+$/.test(val), "Must be a whole number")
    .refine((val) => parseInt(val) >= 1 && parseInt(val) <= 254, {
      message: "Must be between 1 and 254",
    }),
  dataServerArea: z
    .string()
    .regex(/^L(0[1-9]|[1-9][0-9])$/, "Must be 'L' followed by 01–99"),
  alarmServerArea: z
    .string()
    .regex(/^A(0[1-9]|[1-9][0-9])$/, "Must be 'A' followed by 01–99"),
  processArea: z.string().min(1, "Process Area is required"),
  paxMajor: z
    .string()
    .refine((val) => /^\d+$/.test(val), "Must be a whole number"),
  paxMinor: z
    .string()
    .refine((val) => /^\d+$/.test(val), "Must be a whole number"),
});

export type SystemFieldFormValues = z.infer<typeof systemFieldsSchema>;
