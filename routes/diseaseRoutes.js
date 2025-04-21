const express = require('express');
const router = express.Router();
const diseaseController = require('../controllers/diseaseController');

router.get('/', diseaseController.getAllDiseases);
router.get('/:id', diseaseController.getDiseaseById);
router.get('/characteristic/:characteristic', diseaseController.getDiseasesByCharacteristic);

module.exports = router;