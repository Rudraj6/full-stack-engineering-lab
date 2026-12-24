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
export const createProducts = (req, res) => {

    // 1. Validate name type
    if (typeof req.body.name !== "string") {
        return res.status(400).json({
            success: false,
            message: "Name must be a string"
        });
    }

    // 2. Sanitize name
   

    const name = req.body.name
                .trim()
                .toLowerCase();

    // 3. Validate name
    if (!name) {
        return res.status(400).json({
            success: false,
            message: "Product name is required"
        });
    }

    const price = req.body.price;

    // 4. Validate missing price
    if (price === undefined || price === null) {
        return res.status(400).json({
            success: false,
            message: "Product price is required"
        });
    }

    // 5. Validate price type
    if (typeof price !== "number") {
        return res.status(400).json({
            success: false,
            message: "Price must be a number"
        });
    }

    // 6. Validate price value
    if (price <= 0) {
        return res.status(400).json({
            success: false,
            message: "Price must be greater than zero"
        });
    }

    
    if (!Number.isFinite(price)) {
        return res.status(400).json({
            success: false,
            message: "Price must be finite number"
        });
    }


    


    ///nested object
    const category = req.body.category;

 

    if(!category || typeof category !== "object" || Array.isArray(category)){
     return res.status(400).json({
            success: false,
            message: "category should be valid"
        })
    }

    if (typeof category.name !== "string" || !category.name.trim()){
      return res.status(400).json({
            success: false,
            message: "category  should be valid"
        })
    }

       if (typeof category.id !== "number" || !Number.isFinite(category.id)){
      return res.status(400).json({
            success: false,
            message: "Id  should be valid"
        })
    }


    // nested array
    const tags = req.body.tags;

    if(!Array.isArray(tags)){
       return res.status(400).json({
            success: false,
            message: "tags  should be array"
        })
    }


if (!tags.every(tag => typeof tag === "string" && tag.trim())) {
    return res.status(400).json({
        success: false,
        message: "Every tag must be a non-empty string"
    });
}

const cleanedTags = tags.map(tag=> tag.trim().toLowerCase());


const cleanedCategory = { ...category, name: category.name.trim()};

    // 7. Success response
    return res.status(201).json({
        success: true,
        message: "Product input is valid",
        data: {
             name,
              price, 
              tags: cleanedTags,
               category:cleanedCategory }
    });
};



