const cropRepository = require('../repositories/cropRepository');

async function getAllCropsBasic() {
    return await cropRepository.getAllCropsBasic();
}

async function getCropDetails(id) {
    const crop = await cropRepository.getCropById(id);
    if (!crop) return null;

    crop.diseases = await cropRepository.getDiseasesForCrop(crop.id);
    crop.pests = await cropRepository.getPestsForCrop(crop.id);

    return crop;
}

module.exports = {
    getAllCropsBasic,
    getCropDetails,
};