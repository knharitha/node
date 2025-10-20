const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const exphbs = require('express-handlebars')
const { allowInsecurePrototypeAccess } = require('@handlebars/allow-prototype-access');
const Handlebars = require('handlebars');
const multer = require('multer')

const app = express()
const port = 3012

// Database connection
require('./config/db')

// View engine setup using express-handlebars
app.engine('hbs', exphbs.engine({
  extname: 'hbs',
  defaultLayout: 'main',             // Use views/layouts/main.hbs
  layoutsDir: path.join(__dirname, 'views', 'layout'),
  handlebars: allowInsecurePrototypeAccess(Handlebars),
  helpers: {
    eq: function (a, b) {
      return a?.toString() === b?.toString();
    }
  }
})
)
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: path.join(__dirname, 'uploads'),
    filename: (req, file, cb) => {
        cb(null, Date.now() + '_' + file.originalname)
    }
})
const upload = multer({ storage })

// Middleware
app.use(express.urlencoded({ extended: true })) // for form submissions
app.use(express.json()) // for JSON payloads
app.use(express.static('public'))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))


//controllers

const empControllers=require('./controllers/empController')
const deptControllers=require('./controllers/departmentController')
const batchController=require('./controllers/batchController')


// Routes
const empRoute = require('./routes/empRoute')
app.use('/', empRoute)
const deptRoute = require('./routes/departmentRoute')
app.use('/department', deptRoute)

const batchRoute = require('./routes/batchRoutes')
app.use('/batches', batchRoute)




// Start server
app.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`)
})
