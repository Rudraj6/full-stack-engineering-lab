const express = require('express');
const app = express();

const port = 3000;



app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.get('/', (req, res) => {
  res.send('Hello World!')
})



// app.get("/products", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Products fetched successfully",
//     data: [
//       { id: 1, name: "Keyboard", price: 1200 },
//       { id: 2, name: "Mouse", price: 500 }
//     ]
//   });
// });

// app.post("/products", (req, res) => {
//   res.status(201).json({
//     success: true,
//     message: "Product created successfully"
//   });
// });



// app.get('/names', (req,res)=>{
//     res.status(200).json({
//         success:true ,
//         message:"Products fetched successfully",
//         date: [{name:"Rudra", age:21},{name:"raj", age:22}]
//     });
// });

// app.post('/names', (req,res)=>{
//     res.status(201).json({
//         success:true,
//         message:"Product is creadted successfully"
//     });
// });



// app.get('/products', (req,res) =>{
//     res.status(200).json({
//         success: true,
//         product: [{ id: 1, name: "Keyboard", price: 1200 }, { id: 2, name: "Iphone", price: 12000 }]
//     });
// });


// app.get('/products/:id', (req,res) =>{
//     const ID = req.params.id;
//     if(ID==1){
//         return res.status(200).send("product");
//     };
//    return res.status(404).send("Product not found.");
// });


const users = [
  { id: 1, name: "Aman", email: "aman@example.com" },
  { id: 10, name: "Riya", email: "riya@example.com" }
];

// GET: Fetch a user by ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const availableUser = users.find((user) => user.id === id);

  if (!availableUser) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  return res.status(200).json({
    success: true,
    data: availableUser
  });
});

// POST: Validate user input
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Bad Request: name and email are required"
    });
  }

  // Demonstration only: user is not saved to the array.
  return res.status(201).json({
    success: true,
    message: "Request validated; user creation is simulated"
  });
});

// PATCH: Check whether a user exists
app.patch("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const availableUser = users.find((user) => user.id === id);

  if (!availableUser) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  // Demonstration only: user fields are not updated yet.
  return res.status(200).json({
    success: true,
    message: "User exists; update logic not implemented"
  });
});



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})