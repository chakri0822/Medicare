import mongoose from 'mongoose';
const appointmentSchema=new mongoose.Schema({patient:{type:mongoose.Schema.Types.ObjectId,ref:'Patient',required:true},doctor:{type:mongoose.Schema.Types.ObjectId,ref:'Doctor',required:true},date:{type:Date,required:true},time:{type:String,required:true},reason:{type:String,trim:true},status:{type:String,enum:['scheduled','confirmed','completed','cancelled','no-show'],default:'scheduled'},notes:{type:String,trim:true},createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'}},{timestamps:true});
appointmentSchema.index({doctor:1,date:1,time:1},{unique:true,partialFilterExpression:{status:{$in:['scheduled','confirmed']}}});
export default mongoose.model('Appointment',appointmentSchema);
