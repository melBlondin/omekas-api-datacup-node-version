const express = require("express");
const router = express.Router();
const { getTemplate } = require('../controllers/templates.controller');

router.get('/template', getTemplate);

// const omekasTemplates = fetch("https://omekas.datacup.io/api/resource_templates")
//                             .then((response) => response.json())
// console.log("hello:"+omekasTemplates)

// router.get("/", async(req,res) => {    
//     res.status(200).json(await omekasTemplates);
// });

// router.get("/:id", (req,res) => {
//     req.params.id
//     res.status(200).json({id: req.params.id});
// })

// router.post("/:id/:title", (req,res) => {
//     const id =req.body.id
//     const title =req.body.title
//     req.json({id:id,title:title});
// })


module.exports = router;