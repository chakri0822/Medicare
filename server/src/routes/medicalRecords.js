import {Router} from 'express';import {list,create,update} from '../controllers/medicalRecordController.js';import {protect,authorize} from '../middleware/auth.js';
const r=Router();r.use(protect);r.get('/',list);r.post('/',authorize('admin','doctor'),create);r.put('/:id',authorize('admin','doctor'),update);export default r;
