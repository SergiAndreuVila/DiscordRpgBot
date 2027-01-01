const Constants = require("../constants.js");
const Lumberjack = require("./Lumberjack.js");
const lumberjackItems = require("../items/lumberjackItems.js");

const { PROFESSIONS } = Constants;

if (!PROFESSIONS || typeof PROFESSIONS.LUMBERJACK !== "number") {
  throw new Error("Constants.PROFESSIONS.LUMBERJACK must be a valid number.");
}

const PROFESSION_REGISTRY = new Map([
  [
    PROFESSIONS.LUMBERJACK,
    Object.freeze({
      id: PROFESSIONS.LUMBERJACK,
      name: "Lumberjack",
      description: "Harvests timber and forest resources.",
      create: () =>
        new Lumberjack(
          PROFESSIONS.LUMBERJACK,
          "Lumberjack",
          "Harvests timber and forest resources.",
          {
            itemsByLevel: Object.freeze({
              1: lumberjackItems.lumberjackItemsLevel_1,
              2: lumberjackItems.lumberjackItemsLevel_2,
              3: lumberjackItems.lumberjackItemsLevel_3,
            }),
          }
        ),
    }),
  ],
]);

function hasProfession(professionId) {
  return typeof professionId === "number" && PROFESSION_REGISTRY.has(professionId);
}

function getProfessionMeta(professionId) {
  if (!hasProfession(professionId)) return null;
  return PROFESSION_REGISTRY.get(professionId);
}

function createProfession(professionId) {
  const entry = getProfessionMeta(professionId);
  if (!entry) return null;
  return entry.create();
}

function listProfessions() {
  return Array.from(PROFESSION_REGISTRY.values()).map(({ id, name, description }) => ({
    id,
    name,
    description,
  }));
}

module.exports = Object.freeze({
  hasProfession,
  getProfessionMeta,
  createProfession,
  listProfessions,
});