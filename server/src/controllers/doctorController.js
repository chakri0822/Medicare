import Doctor from '../models/Doctor.js';
export async function list(req,res){res.json(await Doctor.find().sort({name:1}));}
export async function create(req,res){res.status(201).json(await Doctor.create(req.body));}
export async function update(req,res){const d=await Doctor.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!d)return res.status(404).json({message:'Doctor not found'});res.json(d);}
export async function remove(req,res){const d=await Doctor.findByIdAndDelete(req.params.id);if(!d)return res.status(404).json({message:'Doctor not found'});res.json({message:'Doctor deleted'});}
