ALTER TABLE "order_histories" RENAME COLUMN "productId" TO "origin_product";--> statement-breakpoint
ALTER TABLE "order_histories" RENAME COLUMN "serial_number" TO "product_code";