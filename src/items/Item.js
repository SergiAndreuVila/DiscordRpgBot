class Item {
  constructor(id, name, description = "") {
    if (id === undefined || id === null || !name) {
      throw new Error("Item requires id and name.");
    }

    this.id = id;
    this.name = name;
    this.description = description;
  }
}

function getItemById(itemId, items) {
  if (itemId === undefined || itemId === null || !Array.isArray(items)) {
    return null;
  }

  return items.find((item) => item && item.id === itemId) ?? null;
}

module.exports = {
  Item,
  getItemById,
};