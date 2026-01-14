
import express from 'express'
const route=express.Router();
import {getAllRecord,createNewRecord,updateRecordById,readRecordById,delById} from '../controllers/curdControllers.js'

route.get('/getrecord',getAllRecord)

route.post('/create',createNewRecord);

route.put('/update/:id',updateRecordById);

route.get('/readbyid/:id',readRecordById);

route.delete('/del/:id',delById);


export default route;  
                        