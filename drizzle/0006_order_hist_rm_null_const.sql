ALTER TABLE "order_histories" ALTER COLUMN "pipeline_status" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "order_histories" ALTER COLUMN "pipeline_status_url" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "order_histories" ALTER COLUMN "product_no" SET DATA TYPE varchar(255);