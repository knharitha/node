const express=require('express')
const path=require('path')
const Batch = require('../models/batch')
const department=require('../models/department')


exports.showBatch=async(req,res)=>{
    const dept=await department.find()
    res.render('add-batch',{dept})
}

exports.saveBatch=async(req,res)=>{
    const{batch,department}=req.body
    await new Batch({batchname:batch,department}).save()
    res.redirect('/batches')
}