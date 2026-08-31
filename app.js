const express = require('express');
const collectionRoutes = require('./routes/collectionRoutes');
const bookRoutes = require('./routes/bookRoutes');
const logRoutes = require('./routes/logRoutes');

const app = express();

app.use(express.json());

app.use('/', collectionRoutes);
app.use('/', bookRoutes);
app.use('/', logRoutes);

module.exports = app;
