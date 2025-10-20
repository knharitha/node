const path=require('path')
const express=require('express')
const employee=require('../models/employee')
const department=require('../models/department')
const Batch=require('../models/batch')


exports.showDashboard=async(req,res)=>{
    res.render('dashboard') //filename in views
}

exports.showEmployeeForm=async(req,res)=>{
    const dept=await department.find()
    const selectedDeptId = req.query.department;
    let batches=[]
    if(selectedDeptId){
        batches=await Batch.find({department:selectedDeptId}).populate('department')
    }
    res.render('add',{dept,selectedDeptId,batches})
}

exports.addEmployee=async(req,res)=>{
    const{name,position}=req.body
    const image =req.files?.image?.[0]?.filename || '';
    const resume =req.files?.resume?.[0]?.filename || '';
    await new employee({name,position,image,resume}).save()
    res.redirect('/add') //path in route

}

exports.viewEmployee=async(req,res)=>{
    const emp=await employee.find()
    res.render('viewEMp',{emp})
}

exports.showEditEmp=async(req,res)=>{
    const emp= await employee.findById(req.params.id)
    res.render('editEmp',{emp})
}

exports.updateEmployee = async (req, res) => {
    // if (!req.body) {
    //     return res.status(400).send("Invalid request body.")
    // }
    const { name, position } = req.body
    await employee.findByIdAndUpdate(req.params.id, { name, position })
    res.redirect('/viewEmp')
}


exports.deleteEmployee=async(req,res)=>{
    await employee.findByIdAndDelete(req.params.id)
    res.redirect('/viewEmp')
}

exports.editImage=async(req,res)=>{
    const fetchEmp=await employee.findById(req.params.id)
    res.render('edit_image',{fetchEmp})
}
exports.updateImage=async(req,res)=>{
    const newImage=req.file?.filename
    if(newImage){
        await employee.findByIdAndUpdate(req.params.id,{image:newImage})
    }
    res.redirect('/viewEmp')
}