import Invoice from '../models/Invoice.js';
export async function list(req,res){const filter=req.query.patient?{patient:req.query.patient}:{};res.json(await Invoice.find(filter).sort({createdAt:-1}).populate('patient','patientId name').populate('appointment','date time'));}
export async function create(req,res){res.status(201).json(await Invoice.create(req.body));}
export async function update(req,res){const x=await Invoice.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!x)return res.status(404).json({message:'Invoice not found'});res.json(x);}
