import { z } from "zod";
import { ORDER_BY } from "@/constants/api/enums/orderBy";

const FiltersSchema = z.object({
  name: z.string().optional(),
  id: z.string().uuid().optional(),
  isActive: z.boolean().default(true),
});

const AllowedIncludedFields = z.enum(["id", "name", "productTypeCode", "isActive"]);

const AllowedOrderBy = z.enum(["asc", "desc"]);

const AllowedSortBy = z.enum(["name", "id", "updatedAt"]).default("name");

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
