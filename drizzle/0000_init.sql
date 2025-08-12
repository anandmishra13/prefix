CREATE TABLE "lookup_entries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lookup_version_id" uuid NOT NULL,
	"parent" varchar(255) NOT NULL,
	"identifier" varchar(255) NOT NULL,
	"type" varchar(255) NOT NULL,
	"input_type" varchar(255) NOT NULL,
	"description" text,
	"comment" text,
	"extra_info" jsonb
);

CREATE TABLE "lookup_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"product_type_id" uuid NOT NULL,
	"version_name" varchar(10) NOT NULL,
	"uploaded_by_user_id" uuid NOT NULL,
	"remarks" text,
	"file_name" varchar(255),
	"file_location" varchar(800),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "order_histories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"submission_version" varchar(255) NOT NULL,
	"item_number" varchar(255) NOT NULL,
	"item_number_version" varchar(255) NOT NULL,
	"order_name" varchar(255) NOT NULL,
	"cloned_from_version" varchar(255),
	"product_type_id" uuid NOT NULL,
	"lookup_version_id" uuid NOT NULL,
	"encoded_order_data" jsonb NOT NULL,
	"decoded_order_data" jsonb NOT NULL,
	"pax_tag" varchar(255) NOT NULL,
	"pipeline_status" varchar(255),
	"pipeline_status_url" varchar(1000),
	"origin_product" varchar(255),
	"product_no" varchar(255),
	"unit_id" varchar(255),
	"data_server_area" varchar(255),
	"alarm_server_area" varchar(255),
	"process_area" varchar(255),
	"encoded_changed_order_data" jsonb NOT NULL,
	"decoded_changed_order_data" jsonb NOT NULL,
	"pipeline_response" text,
	"remarks" text,
	"created_by_user_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "product_types" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"file_name_used" varchar(255) NOT NULL,
	"product_type_code" varchar(255) NOT NULL,
	"identifier_code" varchar(255) NOT NULL,
	"created_by_user_id" uuid NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"email" varchar(255),
	"azure_user_id" varchar(800) NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE "role_mappings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"azure_ad_role" varchar(255) NOT NULL,
	"app_role" varchar(255) NOT NULL,
	"created_by" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "permissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"module_name" varchar(255) NOT NULL,
	"action" varchar(255) NOT NULL,
	"description" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "role_permissions" (
	"role_mapping_id" uuid NOT NULL,
	"permission_id" uuid NOT NULL,
	"granted_by" uuid NOT NULL,
	"granted_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "audits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"object_id" uuid,
	"object" varchar(255) NOT NULL,
	"action" varchar(50) NOT NULL,
	"data" jsonb,
	"user_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL;
);

ALTER TABLE "lookup_entries" ADD CONSTRAINT "lookup_entries_lookup_version_id_lookup_versions_id_fk" FOREIGN KEY ("lookup_version_id") REFERENCES "public"."lookup_versions"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "lookup_versions" ADD CONSTRAINT "lookup_versions_product_type_id_product_types_id_fk" FOREIGN KEY ("product_type_id") REFERENCES "public"."product_types"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "lookup_versions" ADD CONSTRAINT "lookup_versions_uploaded_by_user_id_users_id_fk" FOREIGN KEY ("uploaded_by_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "order_histories" ADD CONSTRAINT "order_histories_product_type_id_product_types_id_fk" FOREIGN KEY ("product_type_id") REFERENCES "public"."product_types"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "order_histories" ADD CONSTRAINT "order_histories_lookup_version_id_lookup_versions_id_fk" FOREIGN KEY ("lookup_version_id") REFERENCES "public"."lookup_versions"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "order_histories" ADD CONSTRAINT "order_histories_created_by_user_id_users_id_fk" FOREIGN KEY ("created_by_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "product_types" ADD CONSTRAINT "product_types_created_by_user_id_users_id_fk" FOREIGN KEY ("created_by_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "audits" ADD CONSTRAINT "audits_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
CREATE UNIQUE INDEX "lookup_entries_lookup_version_id_identifier_unique" ON "lookup_entries" USING btree ("lookup_version_id","identifier");
CREATE UNIQUE INDEX "lookup_versions_product_type_id_version_name_unique" ON "lookup_versions" USING btree ("product_type_id","version_name");
CREATE UNIQUE INDEX uq_product_type_code_active ON product_types (product_type_code) WHERE is_active;
CREATE UNIQUE INDEX "role_mapping_id_permission_id_unique" ON "role_permissions" USING btree ("role_mapping_id","permission_id");
CREATE UNIQUE INDEX "azure_user_id_unique" ON "users" USING btree ("azure_user_id");
CREATE UNIQUE INDEX "module_name_action_unique" ON "permissions" USING btree ("module_name","action");
CREATE UNIQUE INDEX "order_histories_item_number_item_number_version_submission_version_unique" ON "order_histories" USING btree ("item_number","item_number_version","submission_version");

CREATE OR REPLACE FUNCTION created_at_updated_at_timestamp_trg()
  RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.created_at := now() AT TIME ZONE 'UTC';
  END IF;
  NEW.updated_at := now() AT TIME ZONE 'UTC';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_timestamp
  BEFORE INSERT OR UPDATE ON users
  FOR EACH ROW
  EXECUTE PROCEDURE created_at_updated_at_timestamp_trg();


CREATE TRIGGER trg_permissions_timestamp
  BEFORE INSERT OR UPDATE ON permissions
  FOR EACH ROW
  EXECUTE PROCEDURE created_at_updated_at_timestamp_trg();

CREATE TRIGGER trg_role_mappings_timestamp
  BEFORE INSERT OR UPDATE ON role_mappings
  FOR EACH ROW
  EXECUTE PROCEDURE created_at_updated_at_timestamp_trg();
