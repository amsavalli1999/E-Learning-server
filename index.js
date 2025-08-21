import express from 'express';
import dotenv from 'dotenv';
import { connectDb } from './datebase/db.js';
import Razorypay from 'razorpay';
import cors from 'cors';

dotenv.config();

export const instance = new Razorypay({
    key_id:process.env.Razorypay_key,
    key_secret:process.env.Razorypay_Secret,
})


const app= express();
app.use(express.json());
app.use(cors());

const port = process.env.PORT;


app.get('/',(req,res)=>{
    res.send('the server is working')
})
app.use("/uploads",express.static("uploads"));


// import routes
import userRoutes from './routes/user.js'
import courseRoutes from "./routes/course.js"
import adminRoutes from "./routes/admin.js";

//  using routes
app.use("/api",userRoutes);
app.use("/api",courseRoutes);
app.use("/api",adminRoutes);

app.listen(port,()=>{
    console.log(`Server is running ${port}`);
    connectDb();
})

