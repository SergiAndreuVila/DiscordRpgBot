const test = require("node:test");
const assert = require("node:assert/strict");

const Constants = require("../src/constants.js");
const { raceToString, classToString } = require("../src/constantsToStrings.js");
const { Item, getItemById } = require("../src/items/Item.js");
const { lumberjackItemsLevel_1 } = require("../src/items/lumberjackItems.js");
const utilities = require("../src/utilities.js");

test("constants namespaces are frozen and have no flat aliases", () => {
  assert.equal(Object.isFrozen(Constants), true);
  assert.equal(Object.isFrozen(Constants.RACES), true);
  assert.equal(Object.isFrozen(Constants.CLASSES), true);
  assert.equal(Object.isFrozen(Constants.LUMBERJACK_ITEMS), true);
  assert.equal(Constants.DWARF, undefined);
  assert.equal(Constants.TWIG_CLUMPS, undefined);
});

test("constantsToStrings maps races and classes strictly", () => {
  assert.equal(raceToString(Constants.RACES.DWARF), "Dwarf");
  assert.equal(classToString(Constants.CLASSES.FIGHTER), "Fighter");
  assert.match(raceToString(999), /Unknown race/i);
});

test("Item constructor validates inputs and getItemById uses strict equality", () => {
  assert.throws(() => new Item(null, "Broken", "desc"));
  assert.throws(() => new Item(1, "", "desc"));

  const found = getItemById(
    Constants.LUMBERJACK_ITEMS.TWIG_CLUMPS,
    lumberjackItemsLevel_1
  );
  assert.equal(found?.name, "Twig Clumps");

  assert.equal(
    getItemById(String(Constants.LUMBERJACK_ITEMS.TWIG_CLUMPS), lumberjackItemsLevel_1),
    null
  );
  assert.equal(getItemById(null, lumberjackItemsLevel_1), null);
});

test("lumberjackItems tables are frozen against mutation", () => {
  assert.equal(Object.isFrozen(lumberjackItemsLevel_1), true);
  assert.throws(() => lumberjackItemsLevel_1.push("hack"));
});

test("utilities helpers handle empty lists and valid id ranges", () => {
  assert.equal(typeof utilities.printItems([]), "string");

  const ids = [
    Constants.LUMBERJACK_ITEMS.TWIG_CLUMPS,
    Constants.LUMBERJACK_ITEMS.PINE_CONES,
  ];
  for (let i = 0; i < 20; i++) {
    const picked = utilities.getRandomItemId(ids);
    assert.ok(ids.includes(picked));
  }
});
