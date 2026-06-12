const express = require("express");
const router = express.Router();


const User = require("../models/User");

router.get("/", async (req,res) =>{
    try{
        console.log("running");
        const users = await User.find().select("-password");

        res.json(users);     
    }catch (error){
        res.status(500).json({
            message:error.message,
        });
    }
});


router.delete("/:id", async (req,res)=> {
    try{
        await User.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message:"User deleted"
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});

module.exports = router;