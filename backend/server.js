// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // MongoDB Connection
// mongoose.connect(process.env.MONGO_URI)
// .then(() => {
//     console.log("MongoDB connected successfully");
// })
// .catch((error) => {
//     console.log("MongoDB Connection Failed:", error.message);
// });

// // Test API 
// app.get("/", (req, res) => {
//     res.send("Backend Connected Successfully");
// });

// app.listen(process.env.PORT, () => {
//     console.log(`Server running on port ${process.env.PORT}`);
// });


const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const app = express();
app.use(cors());
app.use(express.json());
//Student Routes
app.use("/api/students",
    require("./routes/studentRoutes"));
//Home Route
app.get("/",(req,res) => {
    res.send("Student CRUD Backend Running");
});
//Start Server after DB connection
const startServer = async () => {
    await connectDB();
    app.listen(process.env.PORT || 5000,() => {
        console.log("Server running on port 5000");
    });
};
startServer();