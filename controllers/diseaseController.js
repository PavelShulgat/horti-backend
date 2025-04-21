const diseaseService = require('../services/diseaseService');

async function getAllDiseases(req, res) {
    try {
        const diseases = await diseaseService.getAllDiseasesBasic();
        res.json(diseases);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving diseases' });
    }
}

async function getDiseaseById(req, res) {
    try {
        const disease = await diseaseService.getDiseaseDetails(req.params.id);
        if (!disease) {
            return res.status(404).json({ message: 'Disease not found' });
        }
        res.json(disease);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving disease' });
    }
}

async function getDiseasesByCharacteristic(req, res) {
    try {
        const characteristic = req.params.characteristic;
        const diseases = await diseaseService.getDiseasesByCharacteristic(characteristic);
        res.json(diseases);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving diseases by characteristic' });
    }
}

module.exports = {
    getAllDiseases,
    getDiseaseById,
    getDiseasesByCharacteristic,
};