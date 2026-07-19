# Task 12 - Memory Caching with Redis

## Overview

This project demonstrates Redis memory caching using the cache-aside pattern in a Node.js and Express application. The implementation improves API response time by storing frequently accessed product data in Redis, reducing repeated database access.

## Technologies Used

* Node.js
* Express.js
* Redis
* Docker

## Features

* Redis cache-aside implementation
* 30-second Time-To-Live (TTL) for cached data
* Cache hit and cache miss tracking
* Response latency measurement
* Basic cache stampede protection using a refresh lock
* REST API for fetching product data

## Project Structure

```
Task12/
│── controllers/
│   └── productController.js
│── data/
│   └── products.js
│── routes/
│   └── productRoutes.js
│── redis.js
│── server.js
│── package.json
│── README.md
```

## Installation

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Navigate to the project folder.

```bash
cd Task12
```

3. Install dependencies.

```bash
npm install
```

4. Start the Redis container.

```bash
docker run -d --name redis-task12 -p 6379:6379 redis
```

5. Start the application.

```bash
node server.js
```

## API Endpoint

### Get Products

**Request**

```
GET /api/products
```

## Working

* The first request checks Redis for cached data.
* If no cache is available, data is fetched from the simulated database.
* The fetched data is stored in Redis with a TTL of 30 seconds.
* Subsequent requests are served directly from Redis until the cache expires.
* Cache hit ratio and response latency are displayed in the API response.

## Sample Response

### First Request (Cache Miss)

```json
{
  "source": "Database",
  "latency": "2063 ms",
  "hitRatio": "0.00%"
}
```

### Second Request (Cache Hit)

```json
{
  "source": "Redis Cache",
  "latency": "7 ms",
  "hitRatio": "33.33%"
}
```

## Cache Configuration

* Cache Strategy: Cache-Aside
* TTL: 30 seconds
* Cache Key: `products`
* Stampede Protection: Refresh lock using `isRefreshing`

## Outcome

This implementation demonstrates how Redis caching significantly reduces API response time while decreasing database load. The cache-aside strategy, TTL configuration, hit ratio tracking, latency measurement, and basic stampede protection together provide a simple and effective caching solution for read-heavy endpoints.
