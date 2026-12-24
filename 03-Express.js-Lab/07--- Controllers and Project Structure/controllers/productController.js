export const getProducts = (req, res)=>{
    res.status(200).json({
        success: true,
        message: "Product fetched successfully",
        data: [
            {id:1, name:"keyboard", price:1200},
            {id:2, name:"Mouse", price:500}
        ]

    });
};


