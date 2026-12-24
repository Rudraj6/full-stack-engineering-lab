import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

import productRoutes from "./routes/productRoutes.js"

// Middleware to parse URL-encoded data (forms)
app.use(express.urlencoded({ extended: true }));

app.use("/products", productRoutes);

// Start the Server
app.listen(3000, () => {
  console.log(`🚀 Server running in production mode on port ${PORT}`);
});
