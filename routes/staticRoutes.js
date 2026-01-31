const express=require("express");
const router=express.Router();
const URL=require('../models/url')
const {restirctTo}=require("../middlwares/auth")
router.get("/admin/urls",restirctTo(["ADMIN"]),async (req,res)=>{
   
    const allUrls=await URL.find({})
    return res.render('home',{
        urls:allUrls
    })
})
router.get("/",restirctTo(["NORMAL","ADMIN"]),async (req,res)=>{
   
    const allUrls=await URL.find({createdBy:req.user._id})
    return res.render('home',{
        urls:allUrls
    })
})

router.get("/signup",(req,res)=>{
    res.render("signUp")
})

router.get("/login",(req,res)=>{
    res.render("login")
})


module.exports=router;