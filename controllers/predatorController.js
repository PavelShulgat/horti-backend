const predatorService = require('../services/predatorService');

async function getAllPredators(req, res) {
    try {
        const predators = await predatorService.getAllPredatorsBasic();
        res.json(predators);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving predators' });
    }
}

async function getPredatorById(req, res) {
    try {
        const predator = await predatorService.getPredatorDetails(req.params.id);
        if (!predator) {
            return res.status(404).json({ message: 'Predator not found' });
        }
        res.json(predator);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving predator' });
    }
}

module.exports = {
    getAllPredators,
    getPredatorById,
};