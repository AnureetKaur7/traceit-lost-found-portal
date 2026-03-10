const express = require("express");
const router = express.Router();

let users = [];

// signup
router.post("/signup", (req, res) => {

    const {username,password} = req.body;

    if(!username || !password){
        return res.status(400).json({message:"Missing fields"});
    }

    users.push({username,password});

    res.json({message:"Signup successful"});
});

// login
router.post("/login",(req,res)=>{

    const {username,password} = req.body;

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if(!user){
        return res.status(401).json({message:"Invalid credentials"});
    }

    res.json({message:"Login successful"});
});

module.exports = router;