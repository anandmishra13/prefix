import { z } from "zod";
import { ORDER_BY } from "@/constants/api/enums/orderBy";

const AllowedIncludedFields = z.enum(["id", "name", "productTypeId", "versionName", "remarks", "uploadedByUserId", "createdAt"]);
const AllowedOrderBy = z.enum([ORDER_BY.ASC, ORDER_BY.DESC]);
const AllowedSortBy = z.enum(["productTypeName", "versionName", "id", "updatedAt"]);


const FiltersSchema = z.object({
  id: z.string().uuid().optional(),
  versionName: z.string().optional(),
  uploadedByUserId: z.string().uuid().optional(),
  productTypeId: z.string().uuid().optional(),
  productTypeName: z.string().optional(),
  fileName: z.string().optional(),
  remarks: z.string().optional(),
});

export const ListLookupVersionsRequestSchema = z.object({
  filters: FiltersSchema.optional().default({}),
  includeFields: z.array(AllowedIncludedFields).default([]),
  includeProductTypeInfo: z.boolean().default(true),
  orderBy: z.string(AllowedOrderBy).default(ORDER_BY.ASC),
  sortBy: z.string(AllowedSortBy).default("versionName"),
  maxPageLimit: z.boolean().default(false),
  pageLimit: z.number().int().min(1).default(10),
  page: z.number().int().min(1).default(1),
});

export type ListLookupVersionsRequest = z.infer<typeof ListLookupVersionsRequestSchema>;
