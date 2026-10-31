-- 1.1.Hydration stations in Phoenix?
SELECT COUNT(*) AS phoenix_hydration
FROM cooling_centers
WHERE city = 'Phoenix'
  AND kind = 'Hydration Station';


-- 1.2 Mesa and pets?
SELECT name
FROM cooling_centers
WHERE city = 'Mesa'
  AND pets = 'Yes'
ORDER BY name;


-- 1.3. Scottsdale alphabetically.
SELECT name, kind, address
FROM cooling_centers
WHERE city = 'Scottsdale'
ORDER BY name;


-- 1.4 Sites in Tempe?
SELECT COUNT(*) AS tempe_sites
FROM cooling_centers
WHERE city = 'Tempe';


-- 2.1 Rail stations?
SELECT city, COUNT(*) AS station_count
FROM rail_stations
GROUP BY city
ORDER BY station_count DESC, city;


-- 2.2. Cities with fewer than 50,000 people.
SELECT
  cc.name AS site,
  c.name AS city,
  c.pop_2020
FROM cooling_centers AS cc
JOIN cities AS c
  ON cc.city = c.name
WHERE c.pop_2020 < 50000
ORDER BY c.pop_2020, cc.name;


-- 2.3 Maricopa with at least one library.
SELECT DISTINCT c.name AS city
FROM cities AS c
JOIN cooling_centers AS cc
  ON cc.city = c.name
WHERE c.county = 'Maricopa'
  AND cc.name ILIKE '%library%'
ORDER BY city;

-- 2.4 Average population of cities that have at least one site.
SELECT AVG(pop_2020)::numeric(12, 2) AS average_population
FROM (
  SELECT DISTINCT c.name, c.pop_2020
  FROM cities AS c
  JOIN cooling_centers AS cc
    ON cc.city = c.name
) AS cities_with_sites;

-- 3.1. Hydration stations within 400 meters of a light rail station.
SELECT COUNT(DISTINCT cc.id) AS hydration_near_400_light_rail
FROM cooling_centers AS cc
JOIN rail_stations AS rs
  ON ST_DWithin(
    cc.geom::geography,
    rs.geom::geography,
    400
  )
WHERE cc.kind = 'Hydration Station'
  AND rs.service = 'Light Rail';


-- 3.2. Number of streetcar stations and their cities.
SELECT
  COUNT(*) AS streetcar_stations,
  STRING_AGG(DISTINCT city, ', ' ORDER BY city) AS cities
FROM rail_stations
WHERE service = 'StreetCar';


-- 3.3. Station nearest to Burton Barr Central Library.
SELECT
  rs.name AS nearest_station_Burton,
  ROUND(
    ST_Distance(
      cc.geom::geography,
      rs.geom::geography
    )
  ) AS distance_meters
FROM cooling_centers AS cc
CROSS JOIN rail_stations AS rs
WHERE cc.name = 'Burton Barr Central Library'
ORDER BY ST_Distance(
  cc.geom::geography,
  rs.geom::geography
)
LIMIT 1;


-- 3.4. Sites inside Mesa's polygon versus sites labeled Mesa.
SELECT
  COUNT(*) FILTER (
    WHERE ST_Within(cc.geom, c.geom)
  ) AS inside_mesa_polygon,
  COUNT(*) FILTER (
    WHERE cc.city = 'Mesa'
  ) AS city_labeled_mesa
FROM cooling_centers AS cc
CROSS JOIN cities AS c
WHERE c.name = 'Mesa';