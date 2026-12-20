import express from 'express';
const app=express();
import dotenv from 'dotenv'
dotenv.config({path:'backend/config/config.env'});

//import routes

import productRoutes from './routes/products.js';
app.use("/api/v1",productRoutes)

//http:localhost:3000/api/v1/products

console.log("project is running")

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port:${process.env.PORT} 
        in ${process.env.NODE_ENV} mode`);
});



// const express = require('express');
// const app=express();

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });

// // run cd backend
