import { z } from "zod";
import { ORDER_BY } from "@/constants/api/enums/orderBy";

const AllowedIncludedFields = z.enum(["id", "identifier", "type"]);// todo: it should be object instead of array
const AllowedOrderBy = z.enum([ORDER_BY.ASC, ORDER_BY.DESC]);
const AllowedSortBy = z.enum(["identifier", "createdAt"]);

const FiltersSchema = z.object({
  id: z.string().uuid().optional(),
  lookupVersionId: z.string().uuid().optional(),
  uploadedByUserId: z.string().uuid().optional(),
  productTypeId: z.string().uuid().optional(),
  parent: z.string().optional(),
  identifier: z.string().optional(),
  identifiers: z.array(z.string()).optional(),
  type: z.string().optional(),
  description: z.string().optional(),
});

export const ListLookupEntriesRequestSchema = z.object({
  filters: FiltersSchema.optional().default({}),
  includeFields: z.array(AllowedIncludedFields).default([]),
  includeLookupVersionInfo: z.boolean().default(true),
  includeProductTypeInfo: z.boolean().default(true),
  showMapping: z.boolean().default(true),
  orderBy: z.string(AllowedOrderBy).default(ORDER_BY.ASC),
  sortBy: z.string(AllowedSortBy).default("identifier"),
  maxPageLimit: z.boolean().default(false),
  pageLimit: z.number().int().min(1).default(10),
  page: z.number().int().min(1).default(1),
});

export type ListLookupEntriesRequest = z.infer<typeof ListLookupEntriesRequestSchema>;
