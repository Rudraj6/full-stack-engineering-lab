const products = [
    { id:1, name: "Laptop", price: 10000},
    { id:2, name: "Iphone", price: 2000},
    { id:3, name: "Watch", price: 50000}
]


const getProducts = (req,res,next) =>{
    res.status(200).json({
        success: true,
        data: products,
    });
   
}

const getProductById = (req, res, next) => {
    const ID = req.params.id;


    const product = products.find((item)=> {return item.id === Number(ID)});


    if(!product){
        const err = new Error("Product not found");
        err.statusCode = 404;


        return next(err);
    }
    return res.status(200).json({
        success: true,
        data: product
    });
};

export {getProductById, getProducts};