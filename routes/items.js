const express = require("express");
const router = express.Router();

let items = [];

router.post("/lost",(req,res)=>{

    const item = req.body;
    item.type="lost";

    items.push(item);

    res.json({message:"Lost item reported"});
});

router.post("/found",(req,res)=>{

    const item = req.body;
    item.type="found";

    items.push(item);

    res.json({message:"Found item reported"});
});

router.get("/",(req,res)=>{

    res.json(items);

});

router.get("/clear",(req,res)=>{

items = [];

res.send("All items deleted");

});

module.exports = router;