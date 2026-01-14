
// The required: true validator ensures
//  that the field is not empty when saving a document.



import mongoose from "mongoose";
const studentSchema=new mongoose.Schema({
name:{
    type:String,
    required:true

},

age:{type:Number,
    required:true

},
city:{
type:String,
required:true
},
fees:{
    type:mongoose.Decimal128,
    required:true,
    validate:(value)=>value>=100
}


});

//modal
const studentModel=mongoose.model('student',studentSchema);
export default studentModel;