const { Item } = require("./Item.js");
const Constants = require("../constants.js");

const ID = Constants.LUMBERJACK_ITEMS ?? Constants;

const lumberjackItemsLevel_1 = Object.freeze([
  new Item(
    ID.TWIG_CLUMPS,
    "Twig Clumps",
    "Small clusters of twigs used for kindling."
  ),
  new Item(
    ID.FRESH_SAPLINGS,
    "Fresh Saplings",
    "Young trees suitable for basic woodworking."
  ),
  new Item(
    ID.PINE_CONES,
    "Pine Cones",
    "Used in crafting certain potions or as natural firestarters."
  ),
  new Item(
    ID.RUSTIC_BARK,
    "Rustic Bark",
    "Bark from various trees, valuable for medicinal purposes or basic crafting."
  ),
]);

const lumberjackItemsLevel_2 = Object.freeze([
  new Item(
    ID.OAK_KINDLING,
    "Oak Kindling",
    "Denser and more efficient kindling for starting fires."
  ),
  new Item(
    ID.CEDAR_SHAVINGS,
    "Cedar Shavings",
    "Fragrant and smooth wood shavings for crafting."
  ),
  new Item(
    ID.ASHEN_TWIGS,
    "Ashen Twigs",
    "Twigs from special trees, ideal for enchanting purposes."
  ),
  new Item(
    ID.WILLOW_BARK,
    "Willow Bark",
    "Flexible and water-resistant, used in various potions."
  ),
]);

const lumberjackItemsLevel_3 = Object.freeze([
  new Item(
    ID.MAPLE_LOGS,
    "Maple Logs",
    "Versatile wood used in mid-level construction."
  ),
  new Item(
    ID.BIRCH_TIMBER,
    "Birch Timber",
    "Smooth and sturdy timber for crafting furniture."
  ),
  new Item(
    ID.FIR_CONES,
    "Fir Cones",
    "Used in alchemical mixtures for enhancing tools."
  ),
  new Item(
    ID.SPRUCE_RESIN,
    "Spruce Resin",
    "Sticky substance used in advanced woodwork."
  ),
]);

module.exports = Object.freeze({
  lumberjackItemsLevel_1,
  lumberjackItemsLevel_2,
  lumberjackItemsLevel_3,
});