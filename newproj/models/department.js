const mongoose=require('mongoose')

const deptSchema=new mongoose.Schema({
    department:{type:String,required:true},
})

module.exports=mongoose.model('department',deptSchema)