const Constants = require("./constants.js");

const RACE_LABELS = new Map([
  [Constants.RACES?.DWARF ?? Constants.DWARF, "Dwarf"],
  [Constants.RACES?.ELF ?? Constants.ELF, "Elf"],
  [Constants.RACES?.HALFLING ?? Constants.HALFLING, "Halfling"],
  [Constants.RACES?.HUMAN ?? Constants.HUMAN, "Human"],
]);

const CLASS_LABELS = new Map([
  [Constants.CLASSES?.BARBARIAN ?? Constants.BARBARIAN, "Barbarian"],
  [Constants.CLASSES?.ROGUE ?? Constants.ROGUE, "Rogue"],
  [Constants.CLASSES?.WIZARD ?? Constants.WIZARD, "Wizard"],
  [Constants.CLASSES?.CLERIC ?? Constants.CLERIC, "Cleric"],
  [Constants.CLASSES?.FIGHTER ?? Constants.FIGHTER, "Fighter"],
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