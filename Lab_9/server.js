const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const router = require("./routes/courses");

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

app.use("/courses", router);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});