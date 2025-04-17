const cropService = require('../services/cropService');

async function getAllCrops(req, res) {
    try {
        const crops = await cropService.getAllCropsBasic();
        res.json(crops);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving crops' });
    }
}

async function getCropById(req, res) {
    try {
        const crop = await cropService.getCropDetails(req.params.id);
        if (!crop) {
            return res.status(404).json({ message: 'Crop not found' });
        }
        res.json(crop);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving crop' });
    }
}

module.exports = {
    getAllCrops,
    getCropById,
};