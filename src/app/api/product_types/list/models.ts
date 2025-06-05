import { z } from "zod";
import { ORDER_BY } from "@/constants/api/enums/orderBy";

const AllowedIncludedFields = z.enum(["id", "name", "productTypeCode", "createdByUserId", "isActive", "createdAt", "updatedAt"]);
const AllowedSortBy = z.enum(["name", "id", "updatedAt"]);
const AllowedOrderBy = z.enum([ORDER_BY.ASC, ORDER_BY.DESC]);

const FiltersSchema = z.object({
  name: z.string().optional(),
  id: z.string().uuid().optional(),
  isActive: z.boolean().default(true),
});

export const ListProductTypesRequestSchema = z.object({
  filters: FiltersSchema.default({isActive: true}),
  includeFields: z.array(AllowedIncludedFields).default([]),
  orderBy: z.string(AllowedOrderBy).default(ORDER_BY.ASC),
  sortBy: z.string(AllowedSortBy).default("name"),
  maxPageLimit: z.boolean().default(false),
  pageLimit: z.number().int().min(1).default(10),
  page: z.number().int().min(1).default(1),
});

export type ListProductTypesRequest = z.infer<typeof ListProductTypesRequestSchema>;
