const db = require('../db');

async function getAllCropsBasic() {
    const [rows] = await db.query(`
        SELECT
            crop.id,
            crop.name,
            'crop' AS type,
            NULL AS characteristic,
            crop.description,
            images.url AS image
        FROM crop
        LEFT JOIN images ON crop.imageId = images.id
        `);
        return rows;
}


async function getCropById(id) {
    const [rows] = await db.query(`
        SELECT
            crop.id,
            crop.name,
            'crop' AS type,
            crop.description,
            images.url AS image
        FROM crop
        LEFT JOIN images ON crop.imageId = images.id
        WHERE crop.id = ?;
        `, [id]);
    return rows[0];
}

async function getDiseasesForCrop(id) {
    const [rows] = await db.query(`
        SELECT
            d.id,
            d.name,
            i.url AS image
        FROM crop_disease cd
        JOIN disease d ON cd.diseaseId = d.id
        LEFT JOIN images i ON d.imageId = i.id
        WHERE cd.cropId = ?;
        `, [id]);
    return rows;
}

async function getPestsForCrop(id) {
    const [rows] = await db.query(`
        SELECT
            p.id,
            p.name,
            i.url AS image
        FROM crop_pest cp
        JOIN pest p ON cp.pestId = p.id
        LEFT JOIN images i ON p.imageId = i.id
        WHERE cp.cropId = ?;
        `, [id]);
    return rows;
}

module.exports = {
    getAllCropsBasic,
    getCropById,
    getDiseasesForCrop,
    getPestsForCrop,
};