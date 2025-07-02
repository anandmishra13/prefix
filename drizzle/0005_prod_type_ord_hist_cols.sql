ALTER TABLE "order_histories" RENAME COLUMN "changed_order_data" TO "encoded_changed_order_data";--> statement-breakpoint
DROP INDEX "order_histories_item_number_submission_version_unique";--> statement-breakpoint
ALTER TABLE "order_histories" ADD COLUMN "cloned_from_version" varchar(255);--> statement-breakpoint
ALTER TABLE "order_histories" ADD COLUMN "decoded_changed_order_data" jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "product_types" ADD COLUMN "file_name_used" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "product_types" ADD COLUMN "identifier_code" varchar(255);--> statement-breakpoint
CREATE UNIQUE INDEX "order_histories_item_number_submission_version_unique" ON "order_histories" USING btree ("item_number","submission_version");