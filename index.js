const dotenv = require('dotenv');
const express = require('express');
const app = express();
const PORT = 8081;
const userroute = require('./routes/userroutes');
const bookroute = require('./routes/bookroutes');
const dbconnection = require('./config/db')


app.use(express.json());
dotenv.config();
dbconnection();



app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Home page :)"
    });
})

app.use('/',userroute);
app.use('/',bookroute);

// app.all("*",(req,res)=>{
//     res.status(500).json({
//         message:"Not Built Yet"
//     })
// })
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);
})