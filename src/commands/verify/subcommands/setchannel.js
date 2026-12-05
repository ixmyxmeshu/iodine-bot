import { PermissionFlagsBits } from "discord.js";
import DatabaseAPI from "../../../api/database-api.js";

export const permissions = [PermissionFlagsBits.ManageChannels];

export async function execute(interaction) {
    const channel = interaction.options.getChannel("channel");
    const guild = interaction.guild;
    await DatabaseAPI.update("GuildSettings", { guildId: guild.id }, { verify_ChannelId: channel.id });
}
