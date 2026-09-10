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
        type: String,
        default: "Not Started"
    },
    progress:{
        type: Number,
        default: 0
    },
    
    duedate:{
        type:Date
    }

});

const Project = mongoose.model('Project', projectSchema);
export default Project;