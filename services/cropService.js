const cropRepository = require('../repositories/cropRepository');
const Crop = require('../models/Crop');

async function getAllCropsBasic() {
    const crops = await cropRepository.getAllCropsBasic();
    return crops.map(cropData => new Crop(cropData));
}

async function getCropDetails(id) {
    const cropData = await cropRepository.getCropById(id);
    if (!cropData) return null;
  
    const crop = new Crop(cropData);
    const diseases = await cropRepository.getDiseasesForCrop(id);
    const pests = await cropRepository.getPestsForCrop(id);
  
    crop.setDiseases(diseases);
    crop.setPests(pests);
  
    return crop;
}


module.exports = {
    getAllCropsBasic,
    getCropDetails,
};