const express=require('express')
const empControllers=require('../controllers/empController')

const router=express.Router()

const multer=require('multer')
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'uploads/')
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+'_'+file.originalname)
    }
})
const upload=multer({storage})
//pathnames are used for redirect

router.get('/',empControllers.showDashboard)
router.get('/add',empControllers.showEmployeeForm)
router.post('/add',upload.fields([
    {name:'image',maxCount:1},
    {name:'resume',maxCount:1}
]),empControllers.addEmployee)

router.get('/viewEmp',empControllers.viewEmployee)
router.get('/editEmp/:id',empControllers.showEditEmp)
router.post('/update/:id',empControllers.updateEmployee) //give to actions
router.get('/deleteEmp/:id',empControllers.deleteEmployee)
router.get('/editimage/:id',empControllers.editImage)
router.post('/updateImage/:id',upload.single('image'),empControllers.updateImage)

module.exports=router;