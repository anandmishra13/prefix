ALTER TABLE "lookup_entries" RENAME COLUMN "comment_1" TO "comment";--> statement-breakpoint
ALTER TABLE "product_types" ADD COLUMN "active_lookup_version_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "lookup_entries" DROP COLUMN "comment_2";--> statement-breakpoint
ALTER TABLE "lookup_entries" DROP COLUMN "is_disabled";