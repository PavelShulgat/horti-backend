const Disease = require('../models/Disease');
const diseaseRepository = require('../repositories/diseaseRepository');

async function getAllDiseasesBasic() {
    const diseases = await diseaseRepository.getAllDiseasesBasic();
    return diseases.map(diseaseData => new Disease(diseaseData));
}

async function getDiseaseDetails(id) {
    const diseaseData = await diseaseRepository.getDiseaseById(id);
    if (!diseaseData) return null;

    const disease = new Disease(diseaseData);

    const symptoms = await diseaseRepository.getSymptomsForDisease(disease.id);
    const germinationFactors = await diseaseRepository.getGerminationFactors(disease.id);
    const prevention = await diseaseRepository.getPreventionForDisease(disease.id);
    const remedy = await diseaseRepository.getRemediesForDisease(disease.id);
    const spreadingLocation = await diseaseRepository.getSpreadingLocations(disease.id);
    const affectedCrops = await diseaseRepository.getAffectedCrops(disease.id);

    disease.setSymptoms(symptoms);
    disease.setGerminationFactors(germinationFactors);
    disease.setPrevention(prevention);
    disease.setRemedy(remedy);
    disease.setSpreadingLocation(spreadingLocation);
    disease.setAffectedCrops(affectedCrops);

    return disease;
}

async function getDiseasesByCharacteristic(characteristic) {
    const diseases = await diseaseRepository.getByCharacteristic(characteristic);
    return diseases.map(diseaseData => new Disease(diseaseData));
}

module.exports = {
    getAllDiseasesBasic,
    getDiseaseDetails,
    getDiseasesByCharacteristic,
};