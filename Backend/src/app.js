const express = require('express');
require('dotenv').config();
const {connectDB} = require('./config/database');
const {authRouter} = require('./router/authRouter');
const {loanRouter} = require('./router/loanRouter');
const {guarantorRouter} = require('./router/guarantorRouter');
const {appointmentRouter} = require('./router/appointmentRouter');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const app = express()

app.use(express.json());
app.use(cookieParser()); 
app.use(cors({
    origin: process.env.CLINT_URL,
    credentials: true
}));

app.use('/auth', authRouter);
app.use('/loan', loanRouter);
app.use('/guarantor', guarantorRouter);
app.use('/appointment', appointmentRouter);

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
    res.send('About Page')
})

connectDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})
