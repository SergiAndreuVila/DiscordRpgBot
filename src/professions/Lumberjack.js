const Profession = require("./Profession");
const ItemModule = require("../items/Item.js");
const Item = ItemModule.Item ?? ItemModule;
const getItemById = ItemModule.getItemById ?? Item.getItemById;
const items = require("../items/lumberjackItems.js");
const Constants = require("../constants.js");
const utilities = require("../utilities");

const DEFAULT_ITEMS_BY_LEVEL = Object.freeze({
  1: Object.freeze([
    Constants.LUMBERJACK_ITEMS.TWIG_CLUMPS,
    Constants.LUMBERJACK_ITEMS.FRESH_SAPLINGS,
    Constants.LUMBERJACK_ITEMS.PINE_CONES,
    Constants.LUMBERJACK_ITEMS.RUSTIC_BARK,
  ]),
  2: Object.freeze([
    Constants.LUMBERJACK_ITEMS.OAK_KINDLING,
    Constants.LUMBERJACK_ITEMS.CEDAR_SHAVINGS,
    Constants.LUMBERJACK_ITEMS.ASHEN_TWIGS,
    Constants.LUMBERJACK_ITEMS.WILLOW_BARK,
  ]),
  3: Object.freeze([
    Constants.LUMBERJACK_ITEMS.MAPLE_LOGS,
    Constants.LUMBERJACK_ITEMS.BIRCH_TIMBER,
    Constants.LUMBERJACK_ITEMS.FIR_CONES,
    Constants.LUMBERJACK_ITEMS.SPRUCE_RESIN,
  ]),
});

const DEFAULT_TABLES_BY_LEVEL = Object.freeze({
  1: items.lumberjackItemsLevel_1,
  2: items.lumberjackItemsLevel_2 ?? items.lumberjackItemsLevel_1,
  3: items.lumberjackItemsLevel_3 ?? items.lumberjackItemsLevel_1,
});

class Lumberjack extends Profession {
  constructor(
    professionId,
    name = "Lumberjack",
    description = "Harvests timber from trees.",
    options = {}
  ) {
    super(professionId, name, description);
    this.name = name || "Lumberjack";

    const injectedByLevel = options.itemsByLevel;
    this.itemsByLevel = Object.freeze({
      1: injectedByLevel?.[1] ?? DEFAULT_ITEMS_BY_LEVEL[1],
      2: injectedByLevel?.[2] ?? DEFAULT_ITEMS_BY_LEVEL[2],
      3: injectedByLevel?.[3] ?? DEFAULT_ITEMS_BY_LEVEL[3],
    });

    const injectedTables = options.tablesByLevel;
    this.tablesByLevel = Object.freeze({
      1: injectedTables?.[1] ?? DEFAULT_TABLES_BY_LEVEL[1],
      2: injectedTables?.[2] ?? DEFAULT_TABLES_BY_LEVEL[2],
      3: injectedTables?.[3] ?? DEFAULT_TABLES_BY_LEVEL[3],
    });
  }

  getLevelFromExperience(professionExperience = 0) {
    const xp = Number.isFinite(professionExperience)
      ? Math.max(0, professionExperience)
      : 0;
    return Math.min(3, Math.floor(xp / 250) + 1);
  }

  getAvailableItemsByLevel(professionLvl) {
    const pool = this.itemsByLevel[professionLvl] ?? this.itemsByLevel[1];
    return Array.isArray(pool) ? [...pool] : [];
  }

  #resolveItemTable(level) {
    const table = this.tablesByLevel[level] ?? this.tablesByLevel[1];
    if (Array.isArray(table)) return table;

    return [
      ...(items.lumberjackItemsLevel_1 ?? []),
      ...(items.lumberjackItemsLevel_2 ?? []),
      ...(items.lumberjackItemsLevel_3 ?? []),
    ];
  }

  startWorking(professionExperience = 0) {
    const resourceAmount =
      typeof this.amountOfResources === "function"
        ? this.amountOfResources(professionExperience)
        : this.amoutOfResources(professionExperience);

    const level = this.getLevelFromExperience(professionExperience);
    const availableItemIds = this.getAvailableItemsByLevel(level);
    const lookupTable = this.#resolveItemTable(level);
    const itemsObtained = [];

    for (let i = 0; i < resourceAmount; i++) {
      const itemId = utilities.getRandomItemId(availableItemIds);
      if (itemId === null || itemId === undefined) continue;

      const item = getItemById(itemId, lookupTable);
      if (item) {
        itemsObtained.push(item);
      }
    }

    return itemsObtained;
  }
}

module.exports = Lumberjack;