import express from 'express';

import userRoutes from "./routes/userRoutes.js";
import errorMiddleware from './middleware/errorMiddleware.js';
import productRoutes from "./routes/productRoutes.js";

const router = express.Router();

const app = express();
const port = 3000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use("/users", userRoutes);

app.use("/products", productRoutes);


app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


export default router;