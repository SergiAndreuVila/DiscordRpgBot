require("dotenv").config();

const { Client, GatewayIntentBits, MessageFlags } = require("discord.js");
const Constants = require("./constants.js");
const Player = require("./Player");
const utilities = require("./utilities.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
  ],
});

// Almacén temporal en memoria hasta introducir persistencia (Map<userId, Player>)
const playersByOwner = new Map();

function getPlayer(userId) {
  if (userId === null || userId === undefined) return null;
  return playersByOwner.get(userId.toString()) ?? null;
}

async function safeReply(interaction, payload) {
  const options =
    typeof payload === "string" ? { content: payload } : payload;

  if (interaction.replied || interaction.deferred) {
    return interaction.followUp(options);
  }
  return interaction.reply(options);
}

client.once("clientReady", (c) => {
  console.log(`${c.user.tag} is online`);
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (message.content === "hello") {
    message.reply("hello").catch(console.error);
  }
});

async function handleNewCharacter(interaction) {
  const owner = interaction.user.id.toString();

  if (getPlayer(owner)) {
    return safeReply(interaction, {
      content: "You already have a character.",
      flags: MessageFlags.Ephemeral,
    });
  }

  const name = interaction.options.getString("character-name")?.trim();
  const race = interaction.options.getNumber("race");
  const playerClass = interaction.options.getNumber("class");

  if (!name || race === null || playerClass === null) {
    return safeReply(interaction, {
      content: "Error creating character. Please provide all required information.",
      flags: MessageFlags.Ephemeral,
    });
  }

  const player = new Player(owner, name, race, playerClass, null);
  playersByOwner.set(owner, player);

  return safeReply(interaction, "Character created");
}

async function handleSetProfession(interaction) {
  const owner = interaction.user.id.toString();
  const currentPlayer = getPlayer(owner);

  if (!currentPlayer) {
    return safeReply(interaction, {
      content: "You must create a character first",
      flags: MessageFlags.Ephemeral,
    });
  }

  const professionId = interaction.options.getNumber("profession");
  const validIds = Constants.PROFESSIONS
    ? Object.values(Constants.PROFESSIONS)
    : [];

  if (professionId === null || !validIds.includes(professionId)) {
    return safeReply(interaction, {
      content: "Invalid profession selection.",
      flags: MessageFlags.Ephemeral,
    });
  }

  let changed = false;
  try {
    changed = currentPlayer.assignProfession(professionId);
  } catch (error) {
    console.error("Error assigning profession:", error);
    return safeReply(interaction, {
      content: "Could not assign that profession.",
      flags: MessageFlags.Ephemeral,
    });
  }

  const professionName = currentPlayer.getProfessionName();
  const message = changed
    ? `Profession set to **${professionName}** (profession XP reset to 0).`
    : `You already have **${professionName}** assigned.`;

  return safeReply(interaction, {
    content: message,
    flags: MessageFlags.Ephemeral,
  });
}

async function handleMyCharacter(interaction) {
  const currentPlayer = getPlayer(interaction.user.id);

  if (!currentPlayer) {
    return safeReply(interaction, {
      content: "You must create a character first",
      flags: MessageFlags.Ephemeral,
    });
  }

  return safeReply(interaction, currentPlayer.getAllInformationAsString());
}

async function handleStartWorking(interaction) {
  const currentPlayer = getPlayer(interaction.user.id);

  if (!currentPlayer) {
    return safeReply(interaction, {
      content: "You must create a character first",
      flags: MessageFlags.Ephemeral,
    });
  }

  if (currentPlayer.professionId === null || currentPlayer.professionId === undefined) {
    return safeReply(interaction, {
      content: "You don't have a profession yet. Use /set-profession first.",
      flags: MessageFlags.Ephemeral,
    });
  }

  const itemsObtained = currentPlayer.goToWork();
  return safeReply(
    interaction,
    utilities.printItems(itemsObtained, "items obtained")
  );
}

async function handleOpenBackpack(interaction) {
  const currentPlayer = getPlayer(interaction.user.id);

  if (!currentPlayer) {
    return safeReply(interaction, {
      content: "You must create a character first",
      flags: MessageFlags.Ephemeral,
    });
  }

  const backpackItems = currentPlayer.getItems();
  return safeReply(interaction, utilities.printItems(backpackItems, "you have"));
}

const commandHandlers = {
  "new-character": handleNewCharacter,
  "set-profession": handleSetProfession,
  "my-character": handleMyCharacter,
  "start-working": handleStartWorking,
  "open-backpack": handleOpenBackpack,
};

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const handler = commandHandlers[interaction.commandName];
  if (!handler) return;

  try {
    await handler(interaction);
  } catch (error) {
    console.error(`Error in /${interaction.commandName}:`, error);
    await safeReply(interaction, {
      content: "An unexpected error occurred while running this command.",
      flags: MessageFlags.Ephemeral,
    }).catch(console.error);
  }
});

client.login(process.env.TOKEN);