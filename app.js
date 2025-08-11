const express = require("express");
const app = express();
require('dotenv').config();
const port = process.env.port || 5000;
const methodOverride = require("method-override");
app.use(methodOverride('_method'));

const path = require('path');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const employeemodel=require('./models/employeeModels')

// const methodOverride = require("method-override");
// app.use(methodOverride('_method'));

const connectDB = require('./connection');
connectDB();

const navbar = [
    { link: '/basic', name: "Home" },
    { link: '/basic/form', name: 'Add Employee' }
];

const basicroutes = require('./routes/employeeRoute');
app.use('/basic', basicroutes(navbar));

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});








