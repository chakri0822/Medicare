import mongoose from 'mongoose';
const doctorSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},specialization:{type:String,required:true,trim:true},email:{type:String,trim:true,lowercase:true},phone:{type:String,trim:true},experience:{type:Number,min:0,default:0},availableDays:[String],consultationFee:{type:Number,min:0,default:0},status:{type:String,enum:['active','inactive'],default:'active'}},{timestamps:true});
export default mongoose.model('Doctor',doctorSchema);
