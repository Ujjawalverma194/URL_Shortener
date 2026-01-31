const {v4: uuidv4}=require("uuid")
const {setUserId,getUserId}=require("../Service/auth")
const User=require("../models/user");

const handleSignUpUser=async(req,res)=>{
    const {name,email,password}=req.body;
    await User.create({
      name,
      email,
      password
    })
    return res.redirect("/")
}

const handleUserLogin=async(req,res)=>{
    const {email,password}=req.body;
   const user= await User.findOne({email,password})
    if(!user){
        return res.render("login",{
            err:"Invalid username or password"
        })
    }
    
   const token= setUserId(user);
    res.cookie("uid",token);
    return res.redirect("/")
}


module.exports={
    handleSignUpUser,
    handleUserLogin
}