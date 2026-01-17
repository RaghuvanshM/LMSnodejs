const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('this is my libray management api and doing this ');
})
const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);
module.exports = app;