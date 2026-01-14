import mongoose from "mongoose";
const connectDB=async(DATABASE_URL)=>{
try{
    const DB_OPTION={
        dbName:'curd'
    }

    const data=await mongoose.connect(DATABASE_URL,DB_OPTION) //
    console.log("connection sucess")  
}catch(error){
    console.log(error.message);
}
}

export default connectDB;