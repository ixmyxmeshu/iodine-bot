import { SlashCommandBuilder } from "discord.js";
import CommandUtils from "../../utils/command-utils.js";

export const data = new SlashCommandBuilder()
    .setName("infractions")
    .setDescription("Collection of Infraction commands.")

data.addSubcommand(subcommand => subcommand
    .setName("show")
    .setDescription("Displays all the infractions of the given member.")
    .addUserOption(option => option
        .setName("user")
        .setDescription("The user to display the infractions of.")
        .setRequired(true)
    )
)

export const execute = await CommandUtils.transferToSubcommandExecute(import.meta.dirname);
