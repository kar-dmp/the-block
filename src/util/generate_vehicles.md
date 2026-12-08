# `generate_vehicles.mjs`

Seeded script that writes 200 synthetic vehicles to `data/vehicles.json`. `mulberry32(42)` makes each run produce the same sequence.

| Method | What it does |
|---|---|
| `mulberry32(seed)` | Returns a seeded random function. Each call yields a float from 0 up to, but not including, 1. |
| `rand()` | Draws the next float from that generator. |
| `randomBetween(min, max)` | Returns a float in the inclusive `min` to exclusive `max` range. |
| `randInt(min, max)` | Returns an integer from `min` through `max`, inclusive. |
| `choice(values)` | Picks one item from an array with equal odds. |
| `weightedChoice(weightMap)` | Picks an object key using the numeric weights as relative odds. |
| `roundToNearest500(value)` | Rounds a price to the nearest 500. |
| `generateVin()` | Builds a 17-character VIN-like string. The 9th character is a digit; the rest come from letters and digits, skipping I, O, and Q. |
| `getFuelType(engine)` | Maps an engine name to `electric`, `hybrid`, `diesel`, or `gasoline`. |
| `getTransmission(engine, model, bodyStyle)` | Returns `single-speed` for electric engines. Coupes, WRX, Golf GTI, and Mustang can be manual. Everything else is automatic or CVT. |
| `getDrivetrain(make, model, bodyStyle)` | Picks FWD, RWD, AWD, or 4WD from make, model, and body. Subaru, Wrangler, and Bronco are fixed; trucks and SUVs are biased toward all-wheel options. |
| `generateCondition(year, odometerKm, titleStatus)` | Scores condition from 1.0 to 5.0 using age, mileage, and title, then picks a matching report and zero or more damage notes. Lower grades get more, and more serious, notes. |
| `estimatePrice(year, make, model, odometerKm, conditionGrade, titleStatus)` | Estimates a wholesale value from segment, age, mileage, condition, and title, then derives `startingBid`, an optional `reservePrice` (about 70% of vehicles), and an optional `buyNowPrice` (about 20%). |
| `generateBidState(startingBid, reservePrice, buyNowPrice)` | Leaves about 62% of vehicles with no bids. The rest get a bid count and a current bid above the start, held under a buy-now price when one exists. |
| `sampleWithoutReplacement(values, count)` | Returns up to `count` unique items from an array. |
| `pickProvinceAndCity()` | Picks a province from `PROVINCE_WEIGHTS`, then a city in that province. |
| `formatLocalDateTime(date)` | Formats a date as `YYYY-MM-DDTHH:00:00` in local time. |
| `generateAuctionStart()` | Sets an auction start on the hour, 1 to 7 days ahead, using hours from `AUCTION_HOURS`. |
| `lotNumberForIndex(index)` | Turns a list index into a lot id. Index 0 is `A-0001`; a new letter starts every 50 vehicles. |
| `generateVehicle(index)` | Assembles one vehicle: identity, specs, location, condition, pricing, bids, placeholder photos, dealership, and lot. |
| `summarize(vehicles)` | Counts vehicles, how many have a current bid, how many have buy-now, and how titles split across clean, rebuilt, and salvage. The script prints this after writing the file. |
