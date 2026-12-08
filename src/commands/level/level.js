import { SlashCommandBuilder } from "discord.js";
import CommandUtils from "../../utils/command-utils.js";

export const data = new SlashCommandBuilder()
    .setName("level")
    .setDescription("Collection of Leveling commands.")

data.addSubcommand(subcommand => subcommand
    .setName("leaderboard")
    .setDescription("Displays members with the highest levels in the server.")
);

export const execute = await CommandUtils.transferToSubcommandExecute(import.meta.dirname);
