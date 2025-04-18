class Pest {
    constructor({ id, name, dutchName, family, characteristic, description, eggs, image }) {
        this.id = id;
        this.name = name;
        this.dutchName = dutchName;
        this.family = family;
        this.characteristic = characteristic;
        this.description = description;
        this.eggs = eggs;
        this.image = image;

        this.stages = [];
        this.prevention = [];
        this.remedy = [];
        this.affectedCrops = [];
    }

    setStages(data) { this.stages = data; }
    setPrevention(data) { this.prevention = data; }
    setRemedy(data) { this.remedy = data; }
    setAffectedCrops(data) { this.affectedCrops = data; }
}

module.exports = Pest;