const pestService = require('../services/pestService');

async function getAllPests(req, res) {
    try {
        const pests = await pestService.getAllPestsBasic();
        res.json(pests);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving pests' });
    }
}

async function getPestById(req, res) {
    try {
        const pest = await pestService.getPestDetails(req.params.id);
        if (!pest) {
            return res.status(404).json({ message: 'Pest not found' });
        }
        res.json(pest);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving pest' });
    }
}

async function getPestsByCharacteristic(req, res) {
    try {
        const pests = await pestService.getPestsByCharacteristic(req.params.characteristic);
        res.json(pests);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving pests by characteristic' });
    }
}

module.exports = {
    getAllPests,
    getPestById,
    getPestsByCharacteristic,
};