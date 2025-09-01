const express = require('express');
const router = express.Router();

router.get('/' , (req , res)=>{
    res.send("Owner's Home Page")
})

module.exports = router
