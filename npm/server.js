import express from "express";

const app = express();

// Set EJS as the template engine
app.set("view engine", "ejs");

app.get("/profile", (req, res) => {

    res.render("profile", {
        name: "Mohan"
    });

});

app.listen(3000);