const express = require("express")
const router = express.Router()
const controller = require('../controllers/templates.controller')



router.get("/", controller.data);

router.get("/:id", (req,res) => {
    req.params.id
    res.status(200).json({id: req.params.id});
})

router.post("/:id/:title", (req,res) => {
    const id =req.body.id
    const title =req.body.title
    req.json({id:id,title:title});
})


module.exports = router;