import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';


dotenv.config();

dns.setServers(["1.1.1.1", "8.8.8.8"]);


const connectDB = async () => {

    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected successfully");
    }
    
    catch(error){
        console.log("MongoDB connection failed", error.message);
    }
}


export default connectDB;