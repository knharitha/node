const express=require('express')
const deptControllers=require('../controllers/departmentController')

const router=express.Router()

router.get('/',deptControllers.showDepartmentForm)
router.post('/add_dept',deptControllers.saveDepartment)


module.exports=router