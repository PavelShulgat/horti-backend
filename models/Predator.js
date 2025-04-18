class Predator {
    constructor({ id, name, dutchName, family, characteristic, description, eggs, image}) {
        this.id = id;
        this.name = name;
        this.dutchName = dutchName;
        this.family = family;
        this.characteristic = characteristic;
        this.description = description;
        this.eggs = eggs;
        this.image = image;

        this.stages = [];
        this.feed = [];
        this.development = null;
        this.notDevelopment = [];
        this.symptom = [];
        this.targets = [];
    }

    setStages(data) { this.stages = data; }
    setFeed(data) { this.feed = data; }
    setDevelopment(data) { this.development = data; }
    setNoDevelopment(data) { this.notDevelopment = data; }
    setSymptoms(data) { this.symptom = data; }
    setTargets(data) { this.targets = data; }
}

module.exports = Predator;