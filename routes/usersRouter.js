const express = require('express');
const router = express.Router();

router.get('/' , (req , res)=>{
    res.send("User's Home Page")
})

module.exports = router
