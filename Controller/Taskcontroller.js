import Task from "../Models/Task.js";



export const createTask = (req, res) => {
    // Logic to create a task
 
 try {
    const { title, description, status, projectId, assignedTo } = req.body;
 const task = new Task({
     title,
     description,
     status,
     project: projectId,
     assignedTo
 });
 task.save();
    res.status(200).json({ message: "Task created successfully", data: task });
 } catch (error) {
    res.status(500).json({ message: "Error creating task", error: error.message });
 }
}

export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json({ message: "Tasks fetched successfully", data: tasks });
    } catch (error) {
        res.status(500).json({ message: "Error fetching tasks", error: error.message });
    }
}   


export const getTaskById = async (req, res) => {
    try {
        const taskId = req.params.id;   
        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task fetched successfully", data: task });
    } catch (error) {
        res.status(500).json({ message: "Error fetching task", error: error.message });
    }
}   

export const updateTask = async (req, res) => {
    try {
        const taskId = req.params.id;  

        const task = await Task.findByIdAndUpdate(taskId, req.body, { new: true });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        if(user.role !== 'admin' && task.assignedTo.toString() !== user._id.toString()) {   
            return res.status(403).json({ message: "You are not authorized to update this task" });
        }   
       
        res.status(200).json({ message: "Task updated successfully", data: task });
    } catch (error) {
        res.status(500).json({ message: "Error updating task", error: error.message });
    }
}   

export const deleteTask = async (req, res) => {
    try {
        const taskId = req.params.id;  

        const task = await Task.findByIdAndDelete(taskId);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        if(user.role == 'admin'){   
            return res.status(200).json({ message: "Task deleted successfully", data: task });
        }   

        res.status(403).json({ message: "You are not authorized to delete this task", data: task });
    } catch (error) {
        res.status(500).json({ message: "Error deleting task", error: error.message });
    }
}   