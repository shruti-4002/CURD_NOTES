

//**********************************************************************************************************************************


import studentModel from '../model/curdSchema.js';

const getAllRecord=async(req,res)=>{
   try{
    const d=await studentModel.find({})
    res.send(d);

   }catch(error){
    console.log(error);
   }

};

const createNewRecord=async(req,res)=>{
    const{name,age,city,fees}=req.body;
   try{const data=await studentModel({
    name:name,
    age:age,
    city:city,
    fees:fees
   } )
if(data){
    await data.save();
    console.log("new record created ")
}   res.send(data);
   }catch(error){
    console.log(error);
   }
}

 const readRecordById=async(req,res)=>{
    try{
        const record=await studentModel.findById(req.params.id);
        res.send(record);

    }catch(error){
        console.log(error);
    }
 }

  const delById=async(req,res)=>{
    try{
        const result= await studentModel.findByIdAndDelete(req.params.id)
        res.send(result);
    }catch(error){
        console.log(error);
    }
 }


const updateRecordById=async(req,res)=>{
try{
const response=await studentModel.findByIdAndUpdate(req.params.id,req.body);
res.send(response);
}catch(e){
console.log(e);
}
}

   
export {getAllRecord,createNewRecord,updateRecordById,readRecordById,delById};


