import express from 'express';
import {
  createNewRecord,
  getAllRecord,
  getRecordById,
  updateRecordById,
  deleteRecordById
} from '../controllers/curdControllers.js';

const route = express.Router();

route.post('/create', createNewRecord);
route.get('/getrecord', getAllRecord);
route.get('/getrecord/:id', getRecordById);
route.put('/update/:id', updateRecordById);
route.delete('/delete/:id', deleteRecordById);

export default route;
