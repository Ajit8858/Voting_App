const express = require('express');
const app = express();
// const port = 3000;
const bodyParser = require('body-parser');
app.use(bodyParser.json());
const db = require('./db');
require('dotenv').config();
const PORT = process.env.PORT || 3001;

const userRoute = require('./routes/userRoute');
app.use('/user', userRoute);
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});