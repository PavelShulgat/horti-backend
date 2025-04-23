const Pest = require('../models/Pest');
const pestRepository = require('../repositories/pestRepository');

async function getAllPestsBasic() {
    const pests = await pestRepository.getAllPestsBasic();
    return pests.map(pestData => new Pest(pestData));
}

async function getPestDetails(id) {
    const pestData = await pestRepository.getPestById(id);
    if (!pestData) return null;

    const pest = new Pest(pestData);

    const stages = await pestRepository.getPestStages(pest.id);
    const prevention = await pestRepository.getPreventionForPest(pest.id);
    const remedy = await pestRepository.getRemediesForPest(pest.id);
    const affectedCrops = await pestRepository.getAffectedCrops(pest.id);

    pest.setStages(stages);
    pest.setPrevention(prevention);
    pest.setRemedy(remedy);
    pest.setAffectedCrops(affectedCrops);

    return pest;
}

async function getPestsByCharacteristic(characteristic) {
    const pests = await pestRepository.getByCharacteristic(characteristic);
    return pests.map(pestData => new Pest(pestData));
}

module.exports = {
    getAllPestsBasic,
    getPestDetails,
    getPestsByCharacteristic,
};