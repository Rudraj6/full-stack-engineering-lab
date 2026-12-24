const tasks = [];
let newTaskId = 1;

export const createTask = (req,res) =>{
    const {title, description,completed} = req.body;

    const newTask = {
        id: newTaskId++,
        title,
        description,
        completed,
        createdAt: new Date()
    };

    tasks.push(newTask);

    return res.status(200).json({
        success: true,
        message: "Task created successFully",
        task: newTask
    });
};

export const getTask = (req,res) =>{
    return res.status(200).json({
        success: true,
        totalTasks: tasks.length,
        tasks: tasks
    });
};

export const getTaskById = (req,res) =>{

    const taskId = Number(req.params.id);

   const task = tasks.find(task => task.id === taskId);
    if(!task) {
        return res.status(404).json({
            success: false,
            message: "Task is not found"
        });
    }

    return  res.status(200).json({
        success: true,       
        task: task 
    })
};


export const updateTask = (req,res) =>{
        const taskId = Number(req.params.id);

   const task = tasks.find(task => task.id === taskId);
    if(!task) {
        return res.status(404).json({
            success: false,
            message: "Task is not found"
        });
    }

    const {title, description, completed} = req.body ?? {};



    // Validate the complete replacement representation
    if (
        typeof title !== "string" ||
        !title.trim() ||
        typeof description !== "string" ||
        !description.trim() ||
        typeof completed !== "boolean"
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid title, description and completed fields are required"
        });
    }


      task.title = title.trim();
    task.description = description.trim();
    task.completed = completed;

    return res.status(200).json({
        success: true,
        message: "Task updated successfully",
        task
    });


} 


export const deleteTask = (req,res) =>{
    const taskId = Number(req.params.id);

    const taskIndex = tasks.findIndex(
        task => task.id === taskId
    );

    if(taskIndex === -1) {
        res.status(400).json({
            success: false,
            message: "task is not exist"
        });
    }

    const deleteTask = tasks.splice(taskIndex,1);

    return res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        task: deleteTask[0]
    });
};