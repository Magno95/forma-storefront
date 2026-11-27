-- One exposure per visitor and campaign. Purchases enter the report only on confirmation.
SELECT c.id, arm.variant,
       count(DISTINCT e.id)::int AS exposed,
       count(DISTINCT e.id) FILTER (WHERE o.order_ref IS NOT NULL)::int AS buyers,
       count(o.order_ref)::int AS orders,
       round(100.0 * count(DISTINCT e.id) FILTER (WHERE o.order_ref IS NOT NULL)
         / nullif(count(DISTINCT e.id), 0), 2) AS conversion_pct
FROM forma_ops.campaign c CROSS JOIN (VALUES ('A'), ('B')) AS arm(variant)
LEFT JOIN forma_ops.exposure e ON e.campaign = c.id AND e.variant = arm.variant
LEFT JOIN forma_ops.capture p ON p.exposure_id = e.id
LEFT JOIN forma_ops.confirmed_order o USING (order_ref)
WHERE c.id = $1
GROUP BY c.id, arm.variant ORDER BY arm.variant
