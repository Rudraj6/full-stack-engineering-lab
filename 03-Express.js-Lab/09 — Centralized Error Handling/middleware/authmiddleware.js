const authMiddleware = (req, res, next) => {

    const isAuthenticated = false;

    if (!isAuthenticated) {
        const error = new Error("Unauthorized access");
        error.statusCode = 401;
        

       
        return next(error);
        
    }

    next();
};

export default authMiddleware;