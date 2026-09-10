import Project from '../Models/Project.js';

export const createProject = async (req, res) => {
    try{
       const projects= new Project(req.body);
       
       await projects.save();
       res.status(201).json(projects);
    }
    catch(error){
        res.status(500).json({message: "Error creating project", error: error.message});
    }
}
export const getAllProjects = async (req, res) => {
    try{
        const projects = await Project.find();
        res.status(200).json(projects);
    }
    catch(error){
        res.status(500).json({message: "Error fetching projects", error: error.message});
    }
}

export const getProjectById = async (req, res) => {
    try{
        const projectId=req.params.id;   // get the project ID from the request parameters
        const project = await Project.findById(projectId);// find the project by ID in the database
        if(!project){
            return res.status(404).json({message: "Project not found"});
        }
        res.status(200).json({message: "Project found", data: project});
    }
    catch(error){
        res.status(500).json({message: "Error fetching project by ID", error: error.message});
    }
}


export const EditProjects = async (req, res)=>{
    try{
        const projectId= req.params.id;
        const{name, description, status, progress, duedate}= req.body;
        const project = await Project.findById({_id:projectId});
        console.log(project);
        if(!project){
            return res.status(404).json({message: "Project not found"});
        }
        project.name = name;
        project.description = description;
        project.status = status;
        project.progress = progress;
        project.duedate = duedate;
        await project.save();
        res.status(200).json({message: "Project updated", data: project});
    }
    catch(error){
        res.status(500).json({message:"Error Updating Projects", error:error.message})
    }
}

export const DeleteProjects =async (req,res)=>{
    try{
        const projectId= req.params.id;
        const project = await Project.findByIdAndDelete(projectId);

        if(!project){
            return res.status(404).json({message: "Project not found"});
        }
        res.status(200).json({message: "Project deleted", data: project});
    }
    catch(error){
        res.status(500).json({message:"Error Deleting Projects", error:error.message})
    }
}