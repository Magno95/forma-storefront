BEGIN;
CREATE SCHEMA IF NOT EXISTS forma_ops;

CREATE TABLE IF NOT EXISTS forma_ops.campaign (
  id text PRIMARY KEY,
  copy jsonb NOT NULL,
  launched_at timestamptz NOT NULL DEFAULT now(),
  stopped_at timestamptz
);
CREATE UNIQUE INDEX IF NOT EXISTS campaign_one_live
  ON forma_ops.campaign ((true)) WHERE stopped_at IS NULL;

CREATE TABLE IF NOT EXISTS forma_ops.exposure (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  campaign text NOT NULL REFERENCES forma_ops.campaign,
  visitor uuid NOT NULL,
  variant text NOT NULL CHECK (variant IN ('A','B')),
  locale text NOT NULL CHECK (locale IN ('it','en')),
  seen_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (campaign, visitor)
);
CREATE INDEX IF NOT EXISTS exposure_latest ON forma_ops.exposure (visitor, seen_at DESC);

-- The simulated provider's capture survives a failure to create the order.
CREATE TABLE IF NOT EXISTS forma_ops.capture (
  cart_key uuid PRIMARY KEY,
  order_ref uuid UNIQUE NOT NULL,
  payment_ref uuid UNIQUE NOT NULL DEFAULT gen_random_uuid(),
  method text NOT NULL CHECK (method IN ('demo-card','demo-apple-pay')),
  cents integer NOT NULL CHECK (cents > 0),
  lines jsonb NOT NULL,
  captured_at timestamptz NOT NULL DEFAULT now(),
  exposure_id bigint REFERENCES forma_ops.exposure
);
CREATE TABLE IF NOT EXISTS forma_ops.confirmed_order (
  order_ref uuid PRIMARY KEY REFERENCES forma_ops.capture(order_ref),
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  shipped_at timestamptz
);
CREATE OR REPLACE VIEW forma_ops.support AS
SELECT p.order_ref, p.payment_ref, p.cents, p.method, p.captured_at,
       o.confirmed_at, o.shipped_at,
       CASE WHEN o.order_ref IS NULL THEN 'paid_without_order'
            WHEN o.shipped_at IS NULL THEN 'awaiting_dispatch'
            ELSE 'shipped' END AS status
FROM forma_ops.capture p LEFT JOIN forma_ops.confirmed_order o USING (order_ref);
COMMIT;
