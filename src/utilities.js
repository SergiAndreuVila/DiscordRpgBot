function returnPlayer(players, userId) {
  if (!Array.isArray(players) || userId === undefined || userId === null) {
    return null;
  }

  const targetOwner = userId.toString();

  for (const player of players) {
    if (player && player.owner === targetOwner) {
      return player;
    }
  }

  return null;
}

function printItems(itemsToPrint, action) {
  const label = action || "items";

  if (!Array.isArray(itemsToPrint) || itemsToPrint.length === 0) {
    return `${label}: none`;
  }

  const itemCounts = new Map();

  for (const item of itemsToPrint) {
    if (!item || !item.name) continue;
    itemCounts.set(item.name, (itemCounts.get(item.name) ?? 0) + 1);
  }

  if (itemCounts.size === 0) {
    return `${label}: none`;
  }

  const lines = [`${label}:`];
  for (const [itemName, count] of itemCounts.entries()) {
    lines.push(`${count} - ${itemName}`);
  }

  return lines.join("\n");
}

function getRandomItemId(availableItemIds) {
  if (!Array.isArray(availableItemIds) || availableItemIds.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * availableItemIds.length);
  return availableItemIds[randomIndex];
}

module.exports = {
  returnPlayer,
  printItems,
  getRandomItemId,
};