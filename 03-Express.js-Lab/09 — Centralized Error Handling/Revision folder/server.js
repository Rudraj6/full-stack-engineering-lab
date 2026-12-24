import express from 'express';

import productRoutes from "./routes/productRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/products', productRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    const err = new Error(`Route not found: ${req.originalUrl}`);
    err.statusCode = 404;

    next(err);
});

// Centralized error middleware
app.use(errorMiddleware);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});