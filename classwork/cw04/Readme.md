
## webgis-jmarindi
### Author: Jesus Marin Diaz

# Exercise 1
### How many hydration stations are in Phoenix? Hint: AND

56

![EX_1.1](EX_1_1.png)

## Which sites in Mesa allow pets? Names only. Hint: AND

First United Methodist Church of Mesa

![EX_1.2](EX_1_2.png)

## List every Scottsdale site, alphabetically. Hint: ORDER BY
"Appaloosa Library", "Arabian Library", "Cholla Health Center"
"Civic Center Library", "Granite Reef Senior Center" ,"Mustang Library"
"Paiute Neighborhood Center","Scottsdale Congregational United Church of Christ"
"Via Linda Senior Center", "Vista del Camino Community Center"

![EX_1.3](EX_1_3.png)

## How many sites are there in Tempe?

3

![EX_1.4](EX_1_4.png)


# Exercise 2
## How many rail stations does each city have? Biggest count first. Hint: GROUP BY, ORDER BY ... DESC

41 in Phoenix, 23 in Tempe and 7 in Mesa

![EX_2.1](EX_2_1.png)

## Which sites in cities of fewer than 50,000 people, with the population? Hint: JOIN, WHERE on the cities side

8 sites

![EX_2.2](EX_2_2.png)

## Which Maricopa cities have at least one library site? Hint: JOIN, ILIKE, DISTINCT

14 cities, "Buckeye", "Chandler", "El Mirage", "Fountain Hills", "Gilbert", "Glendale", "Goodyear", "Guadalupe", "Litchfield Park", "Mesa", "Peoria", "Phoenix", "Scottsdale", "Surprise"

![EX_2.3](EX_2_3.png)

## What is the Average population of the cities that have at least one site. Hint: avg

235,913

![EX_2.4](EX_2_4.png)

# Exercise 3
## How many hydration stations are within 400 m of a light rail station? Hint: ST_DWithin on geography, count DISTINCT

9

![EX_3.1](EX_3_1.png)

## How many streetcar stations are there, and in which cities? Hint: WHERE service = 'StreetCar'; no spatial function needed

14 in Tempe

![EX_3.2](EX_3_2.png)


## Which station is nearest to Burton Barr Central Library, and how far? Hint: ORDER BY ST_Distance ... LIMIT 1

McDowell / Central Ave at 253 m

![EX_3.3](EX_3_3.png)

## How many sites fall inside Mesa's polygon, and how many say city = 'Mesa'? Hint: ST_Within, then count(*)

13 for both

![EX_3.4](EX_3_4.png)