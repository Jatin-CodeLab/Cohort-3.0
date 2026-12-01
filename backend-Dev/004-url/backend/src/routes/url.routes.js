import express from "express";
import generateCode from "../utils/genrateCode.js";
import urlModel from "../models/url.model.js";

const router = express.Router();


// @POST ye long url ko short kar ne ke liye hai _________/api/url
router.post("/", async function (req, res) {
    const { url } = req.body;
    
    if (!url) { 
        return res.status(400).json({error: "URL is required !"})
    }

    if (url.startsWith("http://") == false && url.startsWith("https://") == false) {
        return res.status(400).json({ error: "URL is Invalid !" }); 
    }

    if (url.length > 2048) {
        return res.status(400).json({error:"URL is too Long !"})
    }

    const code = generateCode()

    const newUrl = await urlModel.create({
        orignalUrl: url,
        shortCode:code,
    })

    return res.status(201).json({
        message: "URL Shorted Successfully !",
        data: {
            orignalUrl: newUrl.orignalUrl,
            shortCode: newUrl.shortCode
        }
    })

});

// @GET ye short url ki sari url show kar ne ke liye _________/api/url
router.get("/",async function (req,res) {
    const urls = await urlModel.find()

    return res.status(200).json({
        message: "URL Fetched !",
        data: {
            urls
        }
    })
})

// @DELETE ye api ka use url ko delete kar ne ke liye use hota hai _________/api/url/:id
router.delete("/:id",async function (req,res) {
    const { id } = req.params
    
    const url = await urlModel.findById(id)

    if (!url) {
        return res.status(404).json({
            message :"URL Not Found"
        })
    }

    await urlModel.findByIdAndDelete(id)

    return res.status(200).json({
        message: "URL Deleted !"
    })
})

export default router;
