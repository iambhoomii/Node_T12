const express = require("express");
require("./redis"); // Connect to Redis

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());

// Routes
app.use("/api", productRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});