import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import chatbotRoutes from './routes/chatbot.route.js';
import cors from 'cors';

const app = express()

dotenv.config()
const port = process.env.PORT||3000

//middlewears
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",   // allow frontend
  methods: ["GET", "POST", "PUT", "DELETE"], 
  allowedHeaders: ["Content-Type", "Authorization"],
}));



 //database connection code
 mongoose.connect(process.env.MONGO_URI)
 .then(()=>{
    console.log("connected to MongoDB")
 }).catch((error)=>{
    console.log("error cnnected to mongodb",error)
 })
//defining Routes
app.use("/bot/v1/",chatbotRoutes)



app.listen(port, () => {
  console.log(`server is running on port ${port}`)
})
