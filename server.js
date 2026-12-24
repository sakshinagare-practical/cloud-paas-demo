const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/info", (req, res) => {
    res.json({
        service: "PaaS",
        platform: "Render",
        application: "sakshi-cloud-paas-demo",
        student: "Sakshi Nagare",
        role: "Student",
        rollNo: "33345",
        message: "Application running successfully!",
        status: "Active"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});
