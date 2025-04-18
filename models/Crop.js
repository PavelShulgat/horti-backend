class Crop {
    constructor({ id, name, description, image}) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.image = image;

        this.diseases = [];
        this.pests = [];
    }

    setDiseases(diseases) {
        this.diseases = diseases;
    }

    setPests(pests) {
        this.pests = pests;
    }
}

module.exports = Crop;