const { nanoid } = require("nanoid")
const URL = require("../models/url")
const handleGenerateNewShortURL = async (req, res) => {
    const body = req.body;
    if ( !body.url) return res.status(400).json({ err: 'url is required' })
    const shortID = nanoid(8)
    await URL.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
        createdBy:req.user._id
    })

   return res.render("home",{
    id:shortID,
   })
}

const handleGetUrl=async(req,res)=>{
   const shortId=req.params.shortId;
  const entry= await URL.findOneAndUpdate({
    shortId
   },{
    $push:{
        visitHistory:{
            timestamp:Date.now()
        }
    }
   });
   res.redirect(entry.redirectURL)
}



const handleAnalytics=async(req,res)=>{
    const shortId=req.params.shortId;
    const result =await URL.findOne({shortId})
    return res.json({totalClicks:result.visitHistory.length, Analytics:result.visitHistory} )
}

module.exports = {
    handleGenerateNewShortURL,
    handleAnalytics,
    handleGetUrl
}