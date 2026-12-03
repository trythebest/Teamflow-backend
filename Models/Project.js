import mongoose from "mongoose";



const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    status:{
        type:String,
        enum: ["planning", "In Progress", "Completed"],
        
    },
    startdate:{
        type:Date
    },
    duedate:{
        type:Date
    }

});

const Project = mongoose.model('Project', projectSchema);
export default Project;