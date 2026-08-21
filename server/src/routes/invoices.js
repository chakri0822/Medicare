import {Router} from 'express';import {list,create,update} from '../controllers/invoiceController.js';import {protect,authorize} from '../middleware/auth.js';
const r=Router();r.use(protect);r.get('/',list);r.post('/',authorize('admin','receptionist'),create);r.put('/:id',authorize('admin','receptionist'),update);export default r;
