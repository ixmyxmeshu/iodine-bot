import { ChannelType, SlashCommandBuilder } from "discord.js";
import CommandUtils from "../../utils/command-utils.js";

export const data = new SlashCommandBuilder()
    .setName("jtc")
    .setDescription("Collection of Join To Create commands.");

data.addSubcommand(subcommand => subcommand
    .setName("setcategory")
    .setDescription("Sets the category for the Join To Create feature")
    .addChannelOption(option => option
        .setName("category")
        .setDescription("The category to set this setting to.")
        .addChannelTypes(ChannelType.GuildCategory)
        .setRequired(true)
    )
);

data.addSubcommand(subcommand => subcommand
    .setName("setchannel")
    .setDescription("Sets the channel you join to create a new personal voice channel.")
    .addChannelOption(option => option
        .setName("channel")
        .setDescription("The channel to set this setting to.")
        .addChannelTypes(ChannelType.GuildVoice)
        .setRequired(true)
    )
);

data.addSubcommand(subcommand => subcommand
    .setName("setname")
    .setDescription("Sets the name of your personal channel.")
    .addStringOption(option => option
        .setName("name")
        .setDescription("The new name for the channel.")
        .setRequired(true)
    )
    .addBooleanOption(option => option
        .setName("default")
        .setDescription("Whether this name should be your default.")
        .setRequired(true)
    )
);

data.addSubcommand(subcommand => subcommand
    .setName("setlimit")
    .setDescription("Sets the user limit of your personal channel.")
    .addIntegerOption(option => option
        .setName("limit")
        .setDescription("The new limit for the channel.")
        .setRequired(true)
    )
);

export const execute = await CommandUtils.transferToSubcommandExecute(import.meta.dirname);
