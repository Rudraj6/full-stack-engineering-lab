import express from "express";

export const getProduct = async(req,res)=>{
    // const products = [
    //     {id:1, name:"Laptop", price: 50000 },
    //     {id:2, name: "Iphone", price: 6000 }
    // ];

        const products = await Promise.reject(
        new Error("Database connection failed")
    );

    // Temporarily simulate an err

    throw new Error("Something went wrong while fetching products");

    res.status(200).json({
        success: true,
        data: products
    });
    
};


export const createProduct = (req, res) => {
    res.status(200).json({
        name: "iphone",
        price:5000,
        tags: [{age:25, name: "rudra"},{age:26, name: "raj"} ]
    })
}





export const deleteProduct = async(req,res, next) => {

   try {

     const products = await Promise.reject(
        new Error("Order database failed")
    );
    
    res.status(200).json({
         "success": true,
    "message": "Orders fetched successfully"
    })

    
   } catch (error) {

    return next(error)
    
   }
   
}

class Car {

    constructor(brand, color) {
        this.brand = bmw;
        this.color = black;
    }

}


