const formatter = require("./constantsToStrings.js");
const Lumberjack = require("./professions/Lumberjack.js");

class Player {
  constructor(owner, name, race, playerClass, profession = null) {
    if (!owner || !name || !race || !playerClass) {
      throw new Error("Player requires owner, name, race, and class.");
    }

    this.owner = owner.toString();
    this.name = name;
    this.race = race;
    this.class = playerClass;
    this.profession = this.#normalizeProfession(profession);

    this.level = 1;
    this.playerExperience = 0;
    this.professionExperience = 0;
    this.items = [];
  }

  #normalizeProfession(profession) {
    if (!profession) return null;
    if (typeof profession === "object" && typeof profession.startWorking === "function") {
      return profession;
    }
    if (profession === "lumberjack" || profession === 1) {
      return new Lumberjack(1, "Lumberjack", "Harvests timber from trees.");
    }
    return null;
  }

  assignProfession(profession) {
    if (this.profession) {
      return false;
    }
    const normalized = this.#normalizeProfession(profession);
    if (!normalized) {
      return false;
    }
    this.profession = normalized;
    return true;
  }

  getAllInformationAsString() {
    const professionName = this.profession ? this.profession.name : "None";

    return [
      `Name: ${this.name}`,
      `Race: ${formatter.raceToString(this.race)}`,
      `Class: ${formatter.classToString(this.class)}`,
      `Profession: ${professionName}`,
      `Level: ${this.level}`,
    ].join("\n");
  }

  goToWork() {
    if (!this.profession) {
      return [];
    }

    const itemsObtained = this.profession.startWorking(this.professionExperience);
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