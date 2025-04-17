const express = require('express');
const app = express();
require('dotenv').config();

//Routes
const cropRoutes = require('./routes/cropRoutes');
const diseaseRoutes = require('./routes/diseaseRoutes');
const pestRoutes = require('./routes/pestRoutes');
const predatorRoutes = require('./routes/predatorRoutes');

app.use(express.json());

app.use(`/crops`, cropRoutes);
app.use(`/diseases`, diseaseRoutes);
app.use(`/pests`, pestRoutes);
app.use(`/predators`, predatorRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});