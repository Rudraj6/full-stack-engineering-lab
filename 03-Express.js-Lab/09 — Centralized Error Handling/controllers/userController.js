import express from "express";

export const getUser = (req,res) =>{


    // const isAuthenticated = true;

    // if (!isAuthenticated) {
    //     const error = new Error("Unauthorized access");

    //     error.statusCode = 401;

    //     return next(error);
    // }


    res.status(200).json({
        success:true,
        Message: "The user is  sucessfully registered"
    });

};


export const createUser= (req,res) => {
     res.status(200).json({
        success: true,
        Message: "The user is sucessfully created"
     });
};