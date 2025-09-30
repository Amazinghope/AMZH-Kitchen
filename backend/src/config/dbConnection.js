import mongoose from "mongoose";

// Function to connect to database

 export const dbConnect  = () =>{
    return mongoose.connect(process.env.MONGO_URI)
};