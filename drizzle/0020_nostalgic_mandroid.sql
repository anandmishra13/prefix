CREATE OR REPLACE FUNCTION product_types_timestamp_trg()
  RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.created_at := now() AT TIME ZONE 'UTC';
  END IF;
  NEW.updated_at := now() AT TIME ZONE 'UTC';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_product_types_timestamp
  BEFORE INSERT OR UPDATE ON product_types
  FOR EACH ROW
  EXECUTE PROCEDURE product_types_timestamp_trg();