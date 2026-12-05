import { ChannelType, SlashCommandBuilder } from "discord.js";
import CommandsUtils from "../../utils/command-utils.js";

export const data = new SlashCommandBuilder()
    .setName("verify")
    .setDescription("Collection of Verification commands.");

data.addSubcommand(subcommand => subcommand
    .setName("setchannel")
    .setDescription("Sets the channel where new members will be displayed.")
    .addChannelOption(option => option
        .setName("channel")
        .setDescription("The channel to display new members in.")
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    )
);

data.addSubcommand(subcommand => subcommand
    .setName("setrole")
    .setDescription("Sets the role to give to verified users.")
    .addRoleOption(option => option
        .setName("role")
        .setDescription("The role to give to verified users.")
        .setRequired(true)
    )
);

data.addSubcommand(subcommand => subcommand
    .setName("accept")
    .setDescription("Accepts the user into the server.")
);

export const execute = await CommandsUtils.transferToSubcommandExecute(import.meta.dirname);
