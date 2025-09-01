const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const db = require('./config/mongoose-connection');
const ownersRouter = require('./routes/ownerSRouters');
const usersRouter = require('./routes/usersRouter');
const productsRouter = require('./routes/productsRouter');




const app = express()
const port = 3000
const localHost = `http://localhost:${port}`




// middleware
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(express.static(path.join(__dirname , 'public')))
app.set('view engine' , 'ejs')
app.use(cookieParser())


// routes
app.use("/owners" , ownersRouter)
app.use("/users" , usersRouter)
app.use("/products" , productsRouter)


// listening to the server
app.listen(port , ()=>[
    console.log(`Server is running at ${localHost}`)
])