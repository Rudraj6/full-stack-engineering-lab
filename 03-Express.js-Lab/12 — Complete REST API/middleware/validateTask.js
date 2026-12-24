const validateTask = (req, res, next) => {

    const { title, description, completed } = req.body ?? {};

    if (
        typeof title !== "string" ||
        !title.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid title is required"
        });
    }

    if (
        typeof description !== "string" ||
        !description.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid description is required"
        });
    }

    if (typeof completed !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "Completed must be true or false"
        });
    }

    next();
};

export default validateTask;