const Profession = require("./Profession");
const Item = require("../items/Item.js");
const items = require("../items/lumberjackItems.js");
const Constants = require("../constants.js");
const utilities = require("../utilities");

const LEVEL_1_ITEM_IDS = Object.freeze([
  Constants.LUMBERJACK_ITEMS?.TWIG_CLUMPS ?? Constants.TWIG_CLUMPS,
  Constants.LUMBERJACK_ITEMS?.FRESH_SAPLINGS ?? Constants.FRESH_SAPLINGS,
  Constants.LUMBERJACK_ITEMS?.PINE_CONES ?? Constants.PINE_CONES,
  Constants.LUMBERJACK_ITEMS?.RUSTIC_BARK ?? Constants.RUSTIC_BARK,
]);

class Lumberjack extends Profession {
  constructor(professionId, name = "Lumberjack", description = "Harvests timber from trees.") {
    super(professionId, name, description);
    this.name = "Lumberjack";
  }

  getLevelFromExperience(professionExperience = 0) {
    const xp = Number.isFinite(professionExperience) ? Math.max(0, professionExperience) : 0;
    return Math.floor(xp / 250) + 1;
  }

  getAvailableItemsByLevel(professionLvl) {
    switch (professionLvl) {
      case 1:
      default:
        return [...LEVEL_1_ITEM_IDS];
    }
  }

  startWorking(professionExperience = 0) {
    const resourceAmount =
      typeof this.amountOfResources === "function"
        ? this.amountOfResources(professionExperience)
        : this.amoutOfResources(professionExperience);

    const level = this.getLevelFromExperience(professionExperience);
    const availableItemIds = this.getAvailableItemsByLevel(level);
    const itemsObtained = [];

    for (let i = 0; i < resourceAmount; i++) {
      const itemId = utilities.getRandomItemId(availableItemIds);
      if (itemId === null || itemId === undefined) continue;

      const item = Item.getItemById(itemId, items.lumberjackItemsLevel_1);
      if (item) {
        itemsObtained.push(item);
      }
    }

    return itemsObtained;
  }
}

module.exports = Lumberjack;
