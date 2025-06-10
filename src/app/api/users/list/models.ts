import { z } from "zod";
import { ORDER_BY } from "@/constants/api/enums/orderBy";

const AllowedIncludedFields = z.enum(["id", "name", "azureUserId", "isActive", "createdAt", "updatedAt"]);
const AllowedOrderBy = z.enum([ORDER_BY.ASC, ORDER_BY.DESC]);
const AllowedSortBy = z.enum(["name", "createdAt", "updatedAt"]);

const FiltersSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().optional(),
  isActive: z.boolean().default(true),
  azureUserId: z.string().optional()
});

export const ListUsersRequestSchema = z.object({
  filters: FiltersSchema.default({isActive: true}),
  includeFields: z.array(AllowedIncludedFields).default([]),
  orderBy: z.string(AllowedOrderBy).default(ORDER_BY.ASC),
  sortBy: z.string(AllowedSortBy).default("name"),
  maxPageLimit: z.boolean().default(false),
  pageLimit: z.number().int().min(1).default(10),
  page: z.number().int().min(1).default(1),
});

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>;
