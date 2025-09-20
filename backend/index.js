import express from 'express';
import dotenv from 'dotenv';
import mongoose  from 'mongoose';
import chatBotRoutes from './routes/chatBotRoute.js';
import cors from 'cors';
const app = express()
dotenv.config();

const port =process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(cors());

// Databse connection code
mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("connected to mongodb")
}).catch((error)=>{
    console.log("error connected to mongodb", error)
})

// Defining Routes
app.use("/bot/v1/",chatBotRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
