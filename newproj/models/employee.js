const mongoose=require('mongoose')

const empSchema=new mongoose.Schema({
    name:{type:String,required:true},
    position:String,
    image:String,
    resume:String,
    batch:{type:mongoose.Schema.Types.ObjectId,ref:'batch'}
})

module.exports=mongoose.model('employee',empSchema)