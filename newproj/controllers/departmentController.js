const path=require('path')
const express=require('express')
const deptmnt=require('../models/department')

exports.showDepartmentForm=async(req,res)=>{
    res.render('add-department') //filename in views
}

exports.saveDepartment=async(req,res)=>{
    const{department}=req.body
    await new deptmnt({department}).save()
    res.redirect('/department') //path in router
}