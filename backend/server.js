const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const queueRoutes = require("./src/routes/queueRoutes");
app.use("/queue" ,queueRoutes);

const queueService = require("./src/services/queueService");

setInterval(()=>{
    queueService.processQueue();
} , 2000);

setInterval(() =>{
    queueService.removeExpiredUsers();
},2000);

setInterval(() =>{
    queueService.removeExpiredLocks();
} ,2000);

app.get("/",(req,res) => {
    res.send("IRCTC Reform System Running");
});

app.listen (5000,() => {
    console.log("Server running on port 5000");
});

