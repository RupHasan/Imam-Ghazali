require("dotenv").config({ path: "../.env" });
const express = require("express");
const pool = require("./db");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("public"));

app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
});
