const predatorRepository = require('../repositories/predatorRepository');

async function getAllPredatorsBasic() {
    return await predatorRepository.getAllPredatorsBasic();
}

async function getPredatorDetails(id) {
    const predator = await predatorRepository.getPredatorById(id);
    if (!predator) return null;

    predator.stages = await predatorRepository.getPredatorStages(predator.id);
    predator.feed = await predatorRepository.getFeedForPredator(predator.id);
    predator.development = await predatorRepository.getDevelopmentConditions(predator.id);
    predator.noDevelopment = await predatorRepository.getNoDevelopmentConditions(predator.id);
    predator.symptom = await predatorRepository.getSymptomsCaused(predator.id);
    predator.targets = await predatorRepository.getTargets(predator.id);

    return predator;
}

module.exports = {
    getAllPredatorsBasic,
    getPredatorDetails,
};