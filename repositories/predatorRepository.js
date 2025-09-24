const db = require('../db');

async function getAllPredatorsBasic() {
    const [rows] = await db.query(`
      SELECT
        predator.id,
        predator.name,
        'predator' AS type,
        predator.characteristic,
        predator.description,
        images.url AS image
      FROM predator
      LEFT JOIN images ON predator.imageId = images.id;
    `);
    return rows;
}

async function getPredatorById(id) {
    const [rows] = await db.query(`
      SELECT
        p.id,
        p.name,
        p.dutchName,
        p.family,
        'predator' AS type,
        p.characteristic,
        p.description,
        p.eggs,
        i.url AS image
      FROM predator p
      LEFT JOIN images i ON p.imageId = i.id
      WHERE p.id = ?;
    `, [id]);
    return rows[0];
}

async function getPredatorStages(id) {
    const [rows] = await db.query(`
      SELECT
        ps.name,
        ps.minLength,
        ps.maxLength,
        c.name AS color,
        ps.location,
        i.url AS image
      FROM predator_stage ps
      LEFT JOIN color c ON ps.colorId = c.id
      LEFT JOIN images i ON ps.imageId = i.id
      WHERE ps.predatorId = ?;
    `, [id]);
    return rows;
}

async function getFeedForPredator(id) {
    const [rows] = await db.query(`
      SELECT description FROM predator_feed WHERE predatorId = ?;
    `, [id]);
    return rows.map(r => r.description);
}

async function getDevelopmentConditions(id) {
    const [rows] = await db.query(`
      SELECT minTemp, maxTemp, minDevDays, maxDevDays
      FROM predator_development
      WHERE predatorId = ?;
    `, [id]);
    return rows[0];
}

async function getNoDevelopmentConditions(id) {
    const [rows] = await db.query(`
      SELECT description FROM predator_no_development WHERE predatorId = ?;
    `, [id]);
    return rows.map(r => r.description);
}

async function getSymptomsCaused(id) {
    const [rows] = await db.query(`
      SELECT
        ps.name AS stage,
        psym.description,
        psym.activity,
        s.description AS symptom
      FROM predator_symptom psym
      JOIN pest_stage ps ON psym.pestStage = ps.id
      LEFT JOIN symptom s ON psym.symptomId = s.id
      WHERE psym.predatorId = ?;
    `, [id]);
    return rows;
}

async function getTargets(id) {
    const [rows] = await db.query(`
      SELECT
        p.id,
        p.name,
        i.url AS image,
        ps.name AS stage
      FROM predator_target pt
      JOIN pest p ON pt.pestId = p.id
      LEFT JOIN images i ON p.imageId = i.id
      JOIN pest_stage ps ON pt.pestStage = ps.id
      WHERE pt.predatorId = ?;
    `, [id]);
    return rows;
}

module.exports = {
    getAllPredatorsBasic,
    getPredatorById,
    getPredatorStages,
    getFeedForPredator,
    getDevelopmentConditions,
    getNoDevelopmentConditions,
    getSymptomsCaused,
    getTargets,
};