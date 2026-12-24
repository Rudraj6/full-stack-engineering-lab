export const getUsers = (req, res) =>{
 res.status(200)
 .json({
    sucess: true,
    message:"user data is successfully fetched",
    data: [
        {name:'Rudra', age:21},
      {name:'Raj', age:22}
    ],
 });
};