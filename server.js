const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Node App Running on AWS 🚀");
});

app.listen(3000, () => console.log("Server started"));