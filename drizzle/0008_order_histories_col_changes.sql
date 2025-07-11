ALTER TABLE "order_histories" RENAME COLUMN "pax_major" TO "pax_tag";
ALTER TABLE "order_histories" DROP COLUMN "pax_minor";