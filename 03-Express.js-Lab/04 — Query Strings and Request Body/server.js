const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/jobs", (req, res) => {
  const location = req.query.location || "All location";
  const type = req.query.type || "All job types";

  res.json({
    location: location,
    type: type,
  });
});

app.get("/products", (req, res) => {
  const category = req.query.category || "All categories";
  const maxPrice = Number(req.query.maxPrice) || "1000000";

  res.json({ category, maxPrice });
});

app.post("/register", (req, res) => {
  res.json({ message: `Hii ${req.body.name}, your age is ${req.body.age}` });
});

app.post("/users", (req, res) => {
  res.status(201).json({ message: "New user created" });
});

app.put("/users/:id", (req, res) => {
  res.json({ message: `user ${req.params.id} replaced` });
});

// app.patch('/users/:id', (req,res)=>{
//    res.json({message:`user ${req.params.id} partially updated`})
// });

app.patch("/users/:id", (req, res) => {
  const userId = req.params.id;
  const newLocation = req.body.location;

  if (!newLocation) {
    return res.status(400).json({
      err: `Location is required`,
    });
  }

  return res.json({
    message: `User ${userId} location updated to ${newLocation}`,
  });
});

app.patch("/products/:id", (req, res) => {
  const productId = req.params.id;
  const newPrice = req.body.price;

  if (newPrice<0) {
    return res.status(400).json({ error: `Price ${newPrice} is not valid` });
  }

  return res.status(200).json({ message: `Product ${productId} price updated to ${newPrice}` });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
