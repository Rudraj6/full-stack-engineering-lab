 export const getOrders = (req, res) =>{
    res.status(200).json({
        success: true,
        message: "All the order detailed is being successfully fetched",
        order: [
            {name:"iphone", price: 250000},
            {name:"laptop", price:5000}
        ],
    });
};
 export const createOrder = (req, res) =>{
    res.status(200).json({
        success: true,
        message: "All the order detailed is being successfully fetched",
        order: [
            {name:"iphone", price: 960000},
            {name:"laptop", price:5000}
        ],
    });
};

 export const getOrdersById = (req, res) =>{
    res.status(200).json({
        success: true,
        message: "All the order detailed is being successfully fetched",
        order: [
            {name:"iphone", price: 260000},
            {name:"laptop", price:5000}
        ],
    });
};