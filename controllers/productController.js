const redis = require("../redis");
const products = require("../data/products");

let cacheHits = 0;
let cacheMisses = 0;
let isRefreshing = false;

const CACHE_KEY = "products";
const TTL = 30;

exports.getProducts = async (req, res) => {
  const startTime = Date.now();

  try {
    // Check cache
    const cachedData = await redis.get(CACHE_KEY);
    console.log("Cached Data:", cachedData);

    if (cachedData) {
      cacheHits++;
      console.log("✅ Cache HIT");

      return res.json({
        source: "Redis Cache",
        latency: `${Date.now() - startTime} ms`,
        hitRatio: `${((cacheHits / (cacheHits + cacheMisses)) * 100).toFixed(2)}%`,
        data: JSON.parse(cachedData),
      });
    }

    cacheMisses++;
    console.log("❌ Cache MISS");

    // Stampede protection
    if (isRefreshing) {
      return res.status(503).json({
        message: "Cache is being refreshed. Please try again shortly.",
      });
    }

    isRefreshing = true;

    // Simulate slow database
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Saving data to Redis...");

    await redis.setEx(CACHE_KEY, TTL, JSON.stringify(products));

    console.log("✅ Data saved to Redis");

    // Verify the data was saved
    const verify = await redis.get(CACHE_KEY);
    console.log("Verification:", verify);

    isRefreshing = false;

    res.json({
      source: "Database",
      latency: `${Date.now() - startTime} ms`,
      hitRatio: `${((cacheHits / (cacheHits + cacheMisses)) * 100).toFixed(2)}%`,
      data: products,
    });
  } catch (error) {
    isRefreshing = false;
    console.error("Redis Error:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};