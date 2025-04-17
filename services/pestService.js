const pestRepository = require('../repositories/pestRepository');

async function getAllPestsBasic() {
    return await pestRepository.getAllPestsBasic();
}

async function getPestDetails(id) {
    const pest = await pestRepository.getPestById(id);
    if (!pest) return null;

    pest.stages = await pestRepository.getPestStages(pest.id);
    pest.prevention = await pestRepository.getPreventionForPest(pest.id);
    pest.remedy = await pestRepository.getRemediesForPest(pest.id);
    pest.affectedCrops = await pestRepository.getAffectedCrops(pest.id);

    return pest;
}

module.exports = {
    getAllPestsBasic,
    getPestDetails,
};