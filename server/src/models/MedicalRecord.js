import mongoose from 'mongoose';
const schema=new mongoose.Schema({patient:{type:mongoose.Schema.Types.ObjectId,ref:'Patient',required:true,index:true},doctor:{type:mongoose.Schema.Types.ObjectId,ref:'Doctor',required:true},appointment:{type:mongoose.Schema.Types.ObjectId,ref:'Appointment'},diagnosis:{type:String,required:true,trim:true},symptoms:[String],prescription:[{medicine:String,dosage:String,duration:String,instructions:String}],notes:String,followUpDate:Date},{timestamps:true});
export default mongoose.model('MedicalRecord',schema);
