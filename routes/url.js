const express=require("express");
const {handleGenerateNewShortURL,handleAnalytics,handleGetUrl}=require("../controllers/url")
const router=express.Router();

router.post("/",handleGenerateNewShortURL)
router.get("/analytics/:shortId",handleAnalytics)
router.get('/:shortId',handleGetUrl);
module.exports=router;