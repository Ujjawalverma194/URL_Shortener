const express=require("express");

const path=require("path")
const URL=require("./models/url")
const cookieParser=require("cookie-parser")
const urlRoute=require("./routes/url")
const staticRoute=require("./routes/staticRoutes")
const userRoute=require("./routes/user")
const {connectToMongodb}=require("./connection")
const {checkAuthentication,restirctTo}=require("./middlwares/auth")
const PORT=8001;

const app=express();
connectToMongodb("mongodb://localhost:27017/short-URL")
.then(()=>console.log("Connected to MongoDb Successfully"))
.catch((err)=>console.log("failed to Connect to MongoDb",err));
app.set("view engine","ejs");
app.set('views',path.resolve("./views"))
app.use(express.json());
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())
app.use(checkAuthentication)
app.use("/url",restirctTo(["NORMAL","ADMIN"]),urlRoute)
app.use("/user",userRoute)
app.get('/:shortId',)
app.use("/" ,staticRoute)

app.listen(PORT,()=>console.log(`Server started at PORT ${PORT}`));