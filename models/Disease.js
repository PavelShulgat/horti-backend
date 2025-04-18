class Disease {
    constructor({ id, name, dutchName, family, characteristic, description, image}) {
        this.id = id;
        this.name = name;
        this.dutchName = dutchName;
        this.family = family;
        this.characteristic = characteristic;
        this.description = description;
        this.image = image;

        this.symptoms = [];
        this.germinationFactors = [];
        this.prevention = [];
        this.remedy = [];
        this.spreadingLocation = [];
        this.affectedCrops = [];
    }

    setSymptoms(data) {this.symptoms = data; }
    setGerminationFactors(data) {this.germinationFactors = data; }
    setPrevention(data) {this.prevention = data; }
    setRemedy(data) {this.remedy = data; }
    setSpreadingLocation(data) {this.spreadingLocation = data; }
    setAffectedCrops(data) {this.affectedCrops = data; }
}

module.exports = Disease;