const mongoose=require('mongoose')

const batchSchema=new mongoose.Schema({
    batchname:{type:String,required:true},
    department:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'department'
    }
})

module.exports = mongoose.model('Batch', batchSchema)
