const RACES = Object.freeze({
  DWARF: 1,
  ELF: 2,
  HALFLING: 3,
  HUMAN: 4,
});

const CLASSES = Object.freeze({
  BARBARIAN: 1,
  ROGUE: 2,
  WIZARD: 3,
  CLERIC: 4,
  FIGHTER: 5,
});

const LUMBERJACK_ITEMS = Object.freeze({
  // LVL 1
  TWIG_CLUMPS: 1,
  FRESH_SAPLINGS: 2,
  PINE_CONES: 3,
  RUSTIC_BARK: 4,
  // LVL 2
  OAK_KINDLING: 5,
  CEDAR_SHAVINGS: 6,
  ASHEN_TWIGS: 7,
  WILLOW_BARK: 8,
  // LVL 3
  MAPLE_LOGS: 9,
  BIRCH_TIMBER: 10,
  FIR_CONES: 11,
  SPRUCE_RESIN: 12,
});

const Constants = Object.freeze({
  RACES,
  CLASSES,
  LUMBERJACK_ITEMS,
  // Alias planos temporales para no romper register-commands.js hasta actualizarlo
  ...RACES,
  ...CLASSES,
  ...LUMBERJACK_ITEMS,
});

module.exports = Constants;