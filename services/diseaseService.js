const diseaseRepository = require('../repositories/diseaseRepository');

async function getAllDiseasesBasic() {
    return await diseaseRepository.getAllDiseasesBasic();
}

async function getDiseaseDetails(id) {
    const disease = await diseaseRepository.getDiseaseById(id);
    if (!disease) return null;

    disease.symptoms = await diseaseRepository.getSymptomsForDisease(disease.id);
    disease.germinationFactors = await diseaseRepository.getGerminationFactors(disease.id);
    disease.prevention = await diseaseRepository.getPreventionForDisease(disease.id);
    disease.remedy = await diseaseRepository.getRemediesForDisease(disease.id);
    disease.spreadingLocation = await diseaseRepository.getSpreadingLocations(disease.id);
    disease.affectedCrops = await diseaseRepository.getAffectedCrops(disease.id);

    return disease;
}

module.exports = {
    getAllDiseasesBasic,
    getDiseaseDetails,
};