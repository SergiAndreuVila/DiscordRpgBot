const Constants = require("./constants.js");

const RACE_LABELS = new Map([
  [Constants.RACES.DWARF, "Dwarf"],
  [Constants.RACES.ELF, "Elf"],
  [Constants.RACES.HALFLING, "Halfling"],
  [Constants.RACES.HUMAN, "Human"],
]);

const CLASS_LABELS = new Map([
  [Constants.CLASSES.BARBARIAN, "Barbarian"],
  [Constants.CLASSES.ROGUE, "Rogue"],
  [Constants.CLASSES.WIZARD, "Wizard"],
  [Constants.CLASSES.CLERIC, "Cleric"],
  [Constants.CLASSES.FIGHTER, "Fighter"],
]);

function mapConstant(map, value, domain) {
  const label = map.get(value);
  if (!label) {
    console.warn(`Unknown ${domain} constant:`, value);
    return `Unknown ${domain}`;
  }
  return label;
}

function raceToString(constant) {
  return mapConstant(RACE_LABELS, constant, "race");
}

function classToString(constant) {
  return mapConstant(CLASS_LABELS, constant, "class");
}

module.exports = {
  raceToString,
  classToString,
};