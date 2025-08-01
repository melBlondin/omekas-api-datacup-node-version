const express = require("express")
const cors = require('cors');
const port = process.env.PORT || 3000
const app = express();

// Enable CORS for all routes
app.use(express.json());

// To allow specific origins
app.use(cors({
       origin: '*',
       methods: ['GET', 'POST', 'PUT', 'DELETE'],
       allowedHeaders: ['Authorization', 'Content-Type'],
       credentials: true
}));

const templates = require("./src/routes/templates.routes")
const items = require("./src/routes/items.routes");

app.use("/api", templates)
app.use("/api", items)//,tbl_items,tbl_templates)

app.listen(port, ()=>{
    console.log(`serveur running at http://localhost:${port}`);

})