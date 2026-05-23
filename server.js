const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const cors = require("cors");
const colors = require("colors");
const connectDB = require("./config/db");

// env config
dotenv.config();


//db connection
connectDB();

// app
const app = express();

// middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// test route
app.get("/", (req, res) => {
    res.send("Server is running fine 🚀");
});

// routes
app.use("/api/v1/user", require("./routes/userRoute"));
app.use("/api/v1/todo", require("./routes/todoRoute"));
app.use("/api/v1/test", require("./routes/testRouter"));

// PORT (IMPORTANT FIX)
const PORT = process.env.PORT || 5000;

// listen (CRITICAL)
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});