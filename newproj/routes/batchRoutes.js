const express=require('express')
const batchController=require('../controllers/batchController')

const router=express.Router()

router.get('/',batchController.showBatch)
router.post('/add_batch',batchController.saveBatch)

module.exports=router