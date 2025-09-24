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
        this.climate = [];
        this.feed = [];
    }

    setStages(data) { this.stages = data; }
    setPrevention(data) { this.prevention = data; }
    setRemedy(data) { this.remedy = data; }
    setAffectedCrops(data) { this.affectedCrops = data; }
    setClimate(data) { this.climate = data; }
    setFeed(data) { this.feed = data; }
}

module.exports = Pest;