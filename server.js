const express = require('express');
const app = express();
const categoryRoutes = require('./routes/categoryRoutes'); //test edit 1
const accountRoutes = require('./routes/accountRoutes');

app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello World!');
    });

app.use('/api/v1/categories', categoryRoutes); //test edit 2
app.use('/api/v1/accounts', accountRoutes);


//test edit 3 handle error lec6/61
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error' });
  });


  module.exports = app;