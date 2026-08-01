const path = require('path')
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const express = require("express");
const pool = require("./db");
const gallaryFile = require("./gallary.js")
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("../public"));
app.use('/gallary', gallaryFile)

app.get('/', (req,res)=>{
    res.send(path.join(__dirname, '../public/index.html'))
})



app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
});
