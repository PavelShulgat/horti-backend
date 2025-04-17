const db = require('../db');

async function getAllDiseasesBasic() {
    const [rows] = await db.query(`
        SELECT
            disease.id,
            disease.name,
            'disease' AS type,
            NULL AS characteristic,
            disease.description,
            images.url AS image
        FROM disease
        LEFT JOIN images ON disease.imageId = images.id
        `);
    return rows;
}

async function getAllDiseasesBasic() {
    const [rows] = await db.query(`
      SELECT
        disease.id,
        disease.name,
        'disease' AS type,
        disease.characteristic,
        disease.description,
        images.url AS image
      FROM disease
      LEFT JOIN images ON disease.imageId = images.id;
    `);
    return rows;
}

async function getDiseaseById(id) {
    const [rows] = await db.query(`
      SELECT
        d.id,
        d.name,
        d.dutchName,
        d.family,
        'disease' AS type,
        d.characteristic,
        d.description,
        i.url AS image
      FROM disease d
      LEFT JOIN images i ON d.imageId = i.id
      WHERE d.id = ?;
    `, [id]);
    return rows[0];
}

async function getSymptomsForDisease(id) {
    const [rows] = await db.query(`
      SELECT
        c.name AS crop,
        cp.cropPart AS cropPart,
        s.description AS symptom
      FROM disease_symptom ds
      JOIN crop_part cp ON ds.cropPartId = cp.id
      JOIN symptom s ON ds.symptomId = s.id
      JOIN crop_disease cd ON cd.diseaseId = ds.diseaseId
      JOIN crop c ON cd.cropId = c.id
      WHERE ds.diseaseId = ?;
    `, [id]);
    return rows;
}

async function getGerminationFactors(id) {
    const [rows] = await db.query(`
      SELECT description FROM germination_factor WHERE diseaseId = ?;
    `, [id]);
    return rows.map(r => r.description);
}

async function getPreventionForDisease(id) {
    const [rows] = await db.query(`
      SELECT p.description
      FROM disease_prevention dp
      JOIN prevention p ON dp.preventionId = p.id
      WHERE dp.diseaseId = ?;
    `, [id]);
    return rows.map(r => r.description);
}

async function getRemediesForDisease(id) {
    const [rows] = await db.query(`
      SELECT r.description
      FROM disease_remedy dr
      JOIN remedy r ON dr.remedyId = r.id
      WHERE dr.diseaseId = ?;
    `, [id]);
    return rows.map(r => r.description);
}
  
async function getSpreadingLocations(id) {
    const [rows] = await db.query(`
      SELECT sl.name
      FROM disease_spreading_location dsl
      JOIN spreading_location sl ON dsl.locationId = sl.id
      WHERE dsl.diseaseId = ?;
    `, [id]);
    return rows.map(r => r.name);
}

async function getAffectedCrops(id) {
    const [rows] = await db.query(`
      SELECT c.id, c.name, i.url AS image
      FROM crop_disease cd
      JOIN crop c ON cd.cropId = c.id
      LEFT JOIN images i ON c.imageId = i.id
      WHERE cd.diseaseId = ?;
    `, [id]);
    return rows;
}

module.exports = {
    getAllDiseasesBasic,
    getDiseaseById,
    getSymptomsForDisease,
    getGerminationFactors,
    getPreventionForDisease,
    getRemediesForDisease,
    getSpreadingLocations,
    getAffectedCrops,
};