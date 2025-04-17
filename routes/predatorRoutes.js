const express = require('express');
const router = express.Router();   
const predatorController = require('../controllers/predatorController');

router.get('/', predatorController.getAllPredators);
router.get('/:id', predatorController.getPredatorById);

module.exports = router;