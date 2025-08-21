import mongoose from "mongoose";

export const connectDb = async() =>{
    try {
        await mongoose.connect("mongodb://localhost:27017/lms");
        console.log("Database Connacted");
        
    } catch (error) {
        console.log(error);
        
    }
}