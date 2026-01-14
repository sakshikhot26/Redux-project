const express = require('express')
require('dotenv').config()
const connectDB = require('./config/db')
const userRoute = require('./Routes/UserRoutes')
const DoctorRoute = require('./Routes/DoctorRoute')
const AppointmentRoute = require('./Routes/AppointmentRoute')
const path = require('path')
const cors = require('cors')

const app = express()
const port = process.env.PORT || 7000

app.use(express.json());
app.use(cors())
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log("===== Incoming Request =====");
  console.log("Method:", req.method);
  console.log("URL:", req.url);
  console.log("Headers:", req.headers);
  console.log("Body:", req.body);
  next();
});


// app.get('/', (req, res) => res.send("hello world"))

app.use('/api/user',userRoute)
app.use('/api/doc', DoctorRoute)
app.use('/api/appointment', AppointmentRoute)

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.listen(port,()=>{
    console.log(`we are running at ${port}👍!`)
})