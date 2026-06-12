const express= require("express");
const router = express.Router();

const Message = require("../models/Message");

router.post("/send", async (req,res) => {
    try{
        const {sender,receiver,text} = req.body;
          
         console.log(req.body);
         
        const message = await Message.create({
            sender,
            receiver,
            text,
        });

        res.status(201).json(message);
    }catch(error){
      res.status(500).json({
        message:error.message,
      });
    }
});

router.get("/:sender/:receiver", async (req, res) => {
  try {
    const { sender, receiver } = req.params;

    const messages = await Message.find({
      $or: [
        { sender, receiver },
        {
          sender: receiver,
          receiver: sender,
        },
      ],
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


module.exports = router;