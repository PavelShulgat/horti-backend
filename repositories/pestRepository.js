const db = require('../db');

async function getAllPestsBasic() {
    const [rows] = await db.query(`
      SELECT
        pest.id,
        pest.name,
        'pest' AS type,
        pest.characteristic,
        pest.description,
        images.url AS image
      FROM pest
      LEFT JOIN images ON pest.imageId = images.id;
    `);
    return rows;
}

async function getPestById(id) {
    const [rows] = await db.query(`
      SELECT
        p.id,
        p.name,
        p.dutchName,
        p.family,
        'pest' AS type,
        p.characteristic,
        p.description,
        p.eggs,
        i.url AS image
      FROM pest p
      LEFT JOIN images i ON p.imageId = i.id
      WHERE p.id = ?;
    `, [id]);
    return rows[0];
}

async function getPestStages(id) {
    const [rows] = await db.query(`
      SELECT
        ps.name,
        ps.minLength,
        ps.maxLength,
        c.name AS color,
        i.url AS image
      FROM pest_stage ps
      LEFT JOIN color c ON ps.colorId = c.id
      LEFT JOIN images i ON ps.imageId = i.id
      WHERE ps.pestId = ?;
    `, [id]);
    return rows;
  
}

async function getPreventionForPest(id) {
    const [rows] = await db.query(`
      SELECT p.description
      FROM pest_prevention pp
      JOIN prevention p ON pp.preventionId = p.id
      WHERE pp.pestId = ?;
    `, [id]);
    return rows.map(r => r.description);
}

async function getRemediesForPest(id) {
    const [rows] = await db.query(`
      SELECT r.description
      FROM pest_remedy pr
      JOIN remedy r ON pr.remedyId = r.id
      WHERE pr.pestId = ?;
    `, [id]);
    return rows.map(r => r.description);
}

async function getAffectedCrops(id) {
    const [rows] = await db.query(`
      SELECT c.id, c.name, i.url AS image
      FROM crop_pest cp
      JOIN crop c ON cp.cropId = c.id
      LEFT JOIN images i ON c.imageId = i.id
      WHERE cp.pestId = ?;
    `, [id]);
    return rows;
}

async function getPestClimate(id) {
  const [rows] = await db.query(`
    SELECT c.climate
    FROM pest_climate pc
    JOIN climate c ON pc.climateId = c.id
    WHERE pc.pestId = ?;
  `, [id]);
  return rows.map(r => r.climate);
}

async function getPestFeed(id) {
  const [rows] = await db.query(`
    SELECT pf.feed
    FROM pest_feed pf
    WHERE pf.pestId = ?;
    `, [id]);
    return rows.map(r => r.feed);
}

async function getByCharacteristic(characteristic) {
  const [rows] = await db.query(`
    SELECT
      pest.id,
      pest.name,
      'pest' AS type,
      pest.characteristic,
      pest.description,
      images.url AS image
    FROM pest
    LEFT JOIN images ON pest.imageId = images.id
    WHERE pest.characteristic = ?;
  `, [characteristic]);
  return rows;
}

module.exports = {
    getAllPestsBasic,
    getPestById,
    getPestStages,
    getPreventionForPest,
    getRemediesForPest,
    getAffectedCrops,
    getByCharacteristic,
    getPestClimate,
    getPestFeed,
};