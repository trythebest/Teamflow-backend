import express from 'express';
import { createTask,deleteTask,getAllTasks,getTaskById, updateTask } from '../Controller/Taskcontroller.js';

const taskRouter=express.Router();

taskRouter.post('/addtask',createTask);
taskRouter.get('/getalltasks',getAllTasks);
taskRouter.get('/gettaskbyid/:id',getTaskById);
taskRouter.put('/updatetask/:id',updateTask);
taskRouter.delete('/deletetask/:id',deleteTask);

export default taskRouter;  