import { ChannelType, SlashCommandBuilder } from "discord.js";
import CommandUtils from "../../utils/command-utils.js";

export const data = new SlashCommandBuilder()
    .setName("jal")
    .setDescription("Collection of Joins And Leaves commands.");

data.addSubcommand(subcommand => subcommand
    .setName("setchannel")
    .setDescription("Sets the channel for join and leave messages.")
    .addChannelOption(option => option
        .setName("channel")
        .setDescription("The channel to use for the messages.")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    )
);

export const execute = await CommandUtils.transferToSubcommandExecute(import.meta.dirname);
