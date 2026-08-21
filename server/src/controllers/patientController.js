import Patient from '../models/Patient.js';
export async function list(req,res){const {q='',page=1,limit=10}=req.query;const filter=q?{$or:[{name:{$regex:q,$options:'i'}},{patientId:{$regex:q,$options:'i'}},{phone:{$regex:q,$options:'i'}}]}:{};const skip=(Number(page)-1)*Number(limit);const [items,total]=await Promise.all([Patient.find(filter).sort({createdAt:-1}).skip(skip).limit(Number(limit)),Patient.countDocuments(filter)]);res.json({items,total,page:Number(page),pages:Math.ceil(total/limit)});}
export async function get(req,res){const p=await Patient.findById(req.params.id);if(!p)return res.status(404).json({message:'Patient not found'});res.json(p);}
export async function create(req,res){const p=await Patient.create(req.body);res.status(201).json(p);}
export async function update(req,res){const p=await Patient.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!p)return res.status(404).json({message:'Patient not found'});res.json(p);}
export async function remove(req,res){const p=await Patient.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({message:'Patient not found'});res.json({message:'Patient deleted'});}
