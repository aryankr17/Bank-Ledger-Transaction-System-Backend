const cookieParser = require("cookie-parser")
const express = require('express')
const app = express();



//Importing routes
const authRouter = require('./routes/auth.routes')
const accountRouter = require('../src/routes/account.routes')
const transactionRoutes = require('../src/routes/transaction.routes')


app.use(express.json())
app.use(cookieParser())



//using routes
app.use("/api/auth",authRouter)
app.use("/api/accounts",accountRouter)
app.use("/api/transactions",transactionRoutes)

module.exports = app;