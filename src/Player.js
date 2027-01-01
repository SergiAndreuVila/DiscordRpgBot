const formatter = require("./constantsToStrings.js");
const {
  hasProfession,
  getProfessionMeta,
  createProfession,
} = require("./professions/professionRegistry.js");

class Player {
  constructor(owner, name, race, playerClass, profession = null) {
    if (!owner || !name || !race || !playerClass) {
      throw new Error("Player requires owner, name, race, and class.");
    }

    this.owner = owner.toString();
    this.name = name;
    this.race = race;
    this.class = playerClass;

    this.professionId = null;
    this.professionExperience = 0;
    this.level = 1;
    this.playerExperience = 0;
    this.items = [];

    if (profession !== null && profession !== undefined) {
      this.assignProfession(profession);
    }
  }

  assignProfession(professionId, { resetExperience = true } = {}) {
    if (!hasProfession(professionId)) {
      throw new Error(`Unknown profession id: ${String(professionId)}`);
    }

    const changed = this.professionId !== professionId;
    this.professionId = professionId;

    if (changed && resetExperience) {
      this.professionExperience = 0;
    }

    return changed;
  }

  getProfessionName() {
    if (this.professionId === null || this.professionId === undefined) {
      return "None";
    }
    const meta = getProfessionMeta(this.professionId);
    return meta ? meta.name : "None";
  }

  getAllInformationAsString() {
    return [
      `Name: ${this.name}`,
      `Race: ${formatter.raceToString(this.race)}`,
      `Class: ${formatter.classToString(this.class)}`,
      `Profession: ${this.getProfessionName()}`,
      `Level: ${this.level}`,
    ].join("\n");
  }

  goToWork() {
    if (this.professionId === null || this.professionId === undefined) {
      return [];
    }

    const profession = createProfession(this.professionId);
    if (!profession || typeof profession.startWorking !== "function") {
      return [];
    }

    const itemsObtained = profession.startWorking(this.professionExperience);
    if (!Array.isArray(itemsObtained) || itemsObtained.length === 0) {
      return [];
    }

    this.items.push(...itemsObtained);
    this.professionExperience += itemsObtained.length * 10;

    return [...itemsObtained];
  }

  getItems() {
    return [...this.items];
  }
}

module.exports = Player;