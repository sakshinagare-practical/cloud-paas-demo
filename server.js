const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome to PaaS Cloud Computing!</h1>
        <h2>Application deployed on Render</h2>
        <p>This is a dynamic Node.js application.</p>
        <hr>
        <h3>Student Details</h3>
        <p>Name: Sakshi Nagare</p>
        <p>Role: Student</p>
        <p>Roll No: 33345</p>
        <p>Project: sakshi-cloud-paas-demo</p>
    `);
});

app.get("/api/info", (req, res) => {
    res.json({
        service: "PaaS",
        platform: "Render",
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
