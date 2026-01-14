import express from 'express';
import dotenv from 'dotenv';
dotenv.config(); 
const app=express();
const PORT=3000;
import connectDB from './db/connect.js'
import route from './routes/route.js'
const DATABASE_URL=process.env.DATABASE_URL||"mongodb://localhost:27017";


//1 connnection
connectDB(DATABASE_URL);

//middleware
app.use(express.json());


//route
app.use('/',route);




app.listen(PORT, () => {
    console.log(`SERVER ${PORT}`);
});
