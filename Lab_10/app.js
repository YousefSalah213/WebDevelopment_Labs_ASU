const express = require("express");
const router = require("./routes/courses");

const app = express();

app.use(express.json());
app.use("/courses", router);

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

module.exports = app;