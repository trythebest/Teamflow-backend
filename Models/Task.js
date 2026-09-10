import mongoose from "mongoose";


const taskSchema = new mongoose.Schema({
    title:{
        type: String,
    },
    status:{
        type: String,
        default: "ToDo",
        enum:["ToDo","In Progress","Completed"]

    },
    
    project:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project'
    },
    assignedTo:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    }

})


const Task= mongoose.model('Task', taskSchema);

export default Task;