
const jwt=require("jsonwebtoken")

const  secret="Ujjawal123@#$"

const setUserId=(user)=>{
   return  jwt.sign({
    _id:user._id,
    email:user.email,
    role:user.role
   },secret)
}


const getUserId=(token)=>{
    if(!token ) return null;
    try {
         return jwt.verify(token,secret)
    } catch (error) {
        return null
    }
    

}
module.exports={
    setUserId,
    getUserId
}
