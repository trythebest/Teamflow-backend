import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './Database/DbConfig.js';
import projectRouter from './Routes/project.router.js';
import taskRouter from './Routes/task.router.js';
import userRouter from './Routes/user.router.js';



dotenv.config();
const app = express();
app.use(cors());
app.use(express.json()); // it helps to get the request from the frontend in json format

connectDB(); // call the connectDB function to connect to the database
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Server is running');
});


app.use('/api/projects', projectRouter);
app.use('/api/tasks', taskRouter);
app.use('/api/users', userRouter);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});