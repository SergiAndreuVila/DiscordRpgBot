const test = require("node:test");
const assert = require("node:assert/strict");

const Constants = require("../src/constants.js");
const { Item } = require("../src/items/Item.js");
const Lumberjack = require("../src/professions/Lumberjack.js");
const {
  hasProfession,
  getProfessionMeta,
  createProfession,
} = require("../src/professions/professionRegistry.js");
const Player = require("../src/Player.js");

const makeItem = (id, name) => new Item(id, name, `${name} description`);

test("Lumberjack scales level and item pools by professionExperience", () => {
  const lumberjack = new Lumberjack(
    Constants.PROFESSIONS.LUMBERJACK,
    "Lumberjack",
    "Harvests timber.",
    {
      tablesByLevel: {
        1: [makeItem(Constants.LUMBERJACK_ITEMS.TWIG_CLUMPS, "Twig Clumps")],
        2: [makeItem(Constants.LUMBERJACK_ITEMS.OAK_KINDLING, "Oak Kindling")],
        3: [makeItem(Constants.LUMBERJACK_ITEMS.MAPLE_LOGS, "Maple Logs")],
      },
    }
  );

  assert.equal(lumberjack.getLevelFromExperience(0), 1);
  assert.equal(lumberjack.getLevelFromExperience(250), 2);
  assert.equal(lumberjack.getLevelFromExperience(500), 3);
  assert.equal(lumberjack.getLevelFromExperience(9999), 3);

  const dropsLv1 = lumberjack.startWorking(0);
  assert.ok(Array.isArray(dropsLv1));
  if (dropsLv1.length > 0) {
    assert.ok(dropsLv1.every((item) => item.id === Constants.LUMBERJACK_ITEMS.TWIG_CLUMPS));
  }
});

test("professionRegistry resolves known professions and rejects unknown ids", () => {
  assert.equal(hasProfession(Constants.PROFESSIONS.LUMBERJACK), true);
  assert.equal(hasProfession(999), false);
  assert.equal(hasProfession("1"), false);

  const meta = getProfessionMeta(Constants.PROFESSIONS.LUMBERJACK);
  assert.equal(meta?.name, "Lumberjack");

  const instance = createProfession(Constants.PROFESSIONS.LUMBERJACK);
  assert.ok(instance instanceof Lumberjack);
  assert.equal(createProfession(999), null);
});

test("Player decouples profession assignment, resets XP on change, and works", () => {
  const player = new Player(
    "123456",
    "Thorin",
    Constants.RACES.DWARF,
    Constants.CLASSES.FIGHTER
  );

  assert.deepEqual(player.goToWork(), []);
  assert.throws(() => player.assignProfession(999));

  assert.equal(player.assignProfession(Constants.PROFESSIONS.LUMBERJACK), true);
  assert.equal(player.assignProfession(Constants.PROFESSIONS.LUMBERJACK), false);

  const loot = player.goToWork();
  assert.ok(Array.isArray(loot));
  assert.equal(player.professionExperience, loot.length * 10);
  assert.equal(player.getItems().length, loot.length);
});
