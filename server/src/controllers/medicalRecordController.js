import MedicalRecord from '../models/MedicalRecord.js';
export async function list(req,res){const filter={};if(req.query.patient)filter.patient=req.query.patient;res.json(await MedicalRecord.find(filter).sort({createdAt:-1}).populate('patient','patientId name').populate('doctor','name specialization'));}
export async function create(req,res){res.status(201).json(await MedicalRecord.create({...req.body,doctor:req.body.doctor||req.user.doctor}));}
export async function update(req,res){const x=await MedicalRecord.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!x)return res.status(404).json({message:'Medical record not found'});res.json(x);}
