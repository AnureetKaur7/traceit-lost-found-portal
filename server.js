const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const authRoutes = require("./routes/auth");
const itemRoutes = require("./routes/items");

app.use("/auth", authRoutes);
app.use("/items", itemRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});