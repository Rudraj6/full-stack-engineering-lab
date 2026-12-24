  const errorMiddleware = (err,req,res,next) =>{


    const statusCode = err.statusCode || 500;

    console.log("error", err.message);
 
    res.status(statusCode).json({
        sucess: false,
        "err": err.messyage || "Internal Server Error",
    });

};


export default errorMiddleware;