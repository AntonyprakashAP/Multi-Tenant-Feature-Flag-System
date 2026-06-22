require('dotenv').config()

const express = require('express');
const mongoose = require('mongoose');
const authRoutes =  require("./routes/authRoutes");

const app = express();

mongoose.connect(process.env.DB_URL)

const db = mongoose.connection;
const PORT = process.env.PORT;

db.on('error', (error) => { 
  console.error(error); 
  process.exit(1) 
});
db.once('open', () => {
  console.log("Connected to the Database:",mongoose.connection.host,mongoose.connection.name)

});

 
//Middleware
app.use(express.json());


//routes
app.use("/api/auth",authRoutes);

//start the server
app.listen(PORT, () => {
  console.log(`Sever is running on : ${PORT}`);

})