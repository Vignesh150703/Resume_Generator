const express       = require('express')
const mongoose      = require('mongoose')
// const morgan        = require('morgan')
const bodyParser    = require('body-parser')
const path = require('path')

// mongoose.connect('mongodb://localhost:27017/testdb',{useNewUrlParser: true, useUnifiedTopology: true})
// mongoose.connect('mongodb://localhost:27017/testdb').then(client =>{
//     console.log("server connected");
// })
const db = mongoose.connection

db.on('error', (err) => {
    console.log(err)
})

db.once('open', () => {
    console.log('Database Connection Established!')
})

const app = express()
const resumeRoute = require('./routes/resume')

// app.use(morgan('dev'))
app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())
app.use(resumeRoute)
app.use(express.static(path.join('./', 'public')))

const PORT = process.env.PORT || 3000

// app.listen(PORT, ()=> {
//     console.log(`Server is running on port ${PORT}`)
// })

mongoose.connect('mongodb://127.0.0.1:27017').then(result =>{
    console.log("connected to database.");
    app.listen(PORT, ()=> {
            console.log(`Server is running on port ${PORT}`)
        })
}).catch(err => console.log(err))
