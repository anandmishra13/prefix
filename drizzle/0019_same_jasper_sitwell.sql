CREATE OR REPLACE FUNCTION users_timestamp_trg()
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
  EXECUTE PROCEDURE users_timestamp_trg();

CREATE OR REPLACE FUNCTION permissions_timestamp_trg()
  RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.created_at := now() AT TIME ZONE 'UTC';
  END IF;
  NEW.updated_at := now() AT TIME ZONE 'UTC';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_permissions_timestamp
  BEFORE INSERT OR UPDATE ON permissions
  FOR EACH ROW
  EXECUTE PROCEDURE permissions_timestamp_trg();

CREATE OR REPLACE FUNCTION role_mappings_timestamp_trg()
  RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.created_at := now() AT TIME ZONE 'UTC';
  END IF;
  NEW.updated_at := now() AT TIME ZONE 'UTC';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_role_mappings_timestamp
  BEFORE INSERT OR UPDATE ON role_mappings
  FOR EACH ROW
  EXECUTE PROCEDURE role_mappings_timestamp_trg();
