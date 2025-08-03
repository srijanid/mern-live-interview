const express = require('express')
const router = express.Router();
const mongoose = require('mongoose')
const bodyParser = require('body-parser')

const app = express();

mongoose.connect()

app.use('/api',require())

app.listen(5000,() => console.log("server running"))