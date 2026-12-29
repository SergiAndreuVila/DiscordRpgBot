require("dotenv").config();

const { REST, Routes, ApplicationCommandOptionType } = require("discord.js");
const Constants = require("./constants.js");

const { RACES, CLASSES, PROFESSIONS } = Constants;

const commands = [
  {
    name: "new-character",
    description: "Create a new character",
    options: [
      {
        name: "character-name",
        description: "Character name",
        type: ApplicationCommandOptionType.String,
        required: true,
      },
      {
        name: "race",
        description: "Select a race",
        type: ApplicationCommandOptionType.Number,
        required: true,
        choices: [
          { name: "Dwarf", value: RACES.DWARF },
          { name: "Elf", value: RACES.ELF },
          { name: "Halfling", value: RACES.HALFLING },
          { name: "Human", value: RACES.HUMAN },
        ],
      },
      {
        name: "class",
        description: "Select a class",
        type: ApplicationCommandOptionType.Number,
        required: true,
        choices: [
          { name: "Barbarian", value: CLASSES.BARBARIAN },
          { name: "Rogue", value: CLASSES.ROGUE },
          { name: "Wizard", value: CLASSES.WIZARD },
          { name: "Cleric", value: CLASSES.CLERIC },
          { name: "Fighter", value: CLASSES.FIGHTER },
        ],
      },
    ],
  },
  {
    name: "set-profession",
    description: "Select or change your character's profession",
    options: [
      {
        name: "profession",
        description: "Select a profession",
        type: ApplicationCommandOptionType.Number,
        required: true,
        choices: [
          { name: "Lumberjack", value: PROFESSIONS.LUMBERJACK },
        ],
      },
    ],
  },
  {
    name: "my-character",
    description: "Get your character information",
  },
  {
    name: "start-working",
    description: "Start working at your designated job",
  },
  {
    name: "open-backpack",
    description: "Let's see what's inside",
  },
];

const { TOKEN, CLIENT_ID, GUILD_ID } = process.env;

if (!TOKEN || !CLIENT_ID || !GUILD_ID) {
  console.error("Missing required env vars: TOKEN, CLIENT_ID, or GUILD_ID.");
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(TOKEN);

(async () => {
  try {
    console.log("Registering slash commands...");
    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );
    console.log("Slash commands were registered successfully.");
  } catch (error) {
    console.error("There was an error registering slash commands:", error);
    process.exitCode = 1;
  }
})();