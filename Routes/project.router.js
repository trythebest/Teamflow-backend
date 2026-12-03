import express from 'express';
import { createProject, getAllProjects,getProjectById,EditProjects,DeleteProjects } from '../Controller/Projectcontroller.js';


const projectRouter=express.Router();

projectRouter.post('/addproject',createProject);
projectRouter.get('/getdata',getAllProjects);
projectRouter.get('/getdata/:id',getProjectById);
projectRouter.put('/editproject/:id',EditProjects);
projectRouter.delete('/deleteproject/:id',DeleteProjects);

export default projectRouter; 