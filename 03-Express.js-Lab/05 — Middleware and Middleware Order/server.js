const express = require('express');
const app = express()
const port = 3000

app.use(express.json());
app.use(express.urlencoded(  { extended:true }));



// app.use((req, res, next) =>{
//  console.log('Request received:', req.method ,req.url );
//  next();
// });




app.use((req,res,next)=>{
  console.log(`${req.method}, ${req.url}`);

  const isAllowed = true;
  if(!isAllowed){
    return res.status(403).send("Access Denied")
  };

  next();
})

app.get("/test", (req, res) => {
  
  res.send("Done");
});

app.get('/', (req, res) => {
  res.send('Hello World!')
});

app.get('/hellow', (req, res) => {
  res.send('Hello World!')
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})