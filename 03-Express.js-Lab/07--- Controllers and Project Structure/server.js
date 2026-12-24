import express from "express";
const app = express();
const port = 3000;

import productRoutes from "./routes/productRoutes.js";

import userRoutes from "./routes/userRoutes.js";

import orderRoutes from "./routes/orderRoutes.js";

app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);

app.get("/", (req,res)=>{
  res.send(`Hello`);
});

app.listen(port, () => {
  console.log(`Your app listening on port ${port}`)
})