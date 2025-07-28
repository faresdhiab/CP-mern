// 1 - require express
const express = require("express");

// 2 - create instance
const app = express();

// 4 - require dotenv
require("dotenv").config();

// 5 - connectDB
const connectDB = require("./config/connectDB");
connectDB();

// Routing
// middleware global
app.use(express.json());

// midddleware routes
app.use("/api/user", require("./routes/user"));
app.use("/api/product", require("./routes/product"));

// 3 - create PORT
const PORT = process.env.PORT;

// 4 - create server
app.listen(PORT, (err) =>
	err ? console.log(err) : console.log(`Server running on port ${PORT} .. `)
);
