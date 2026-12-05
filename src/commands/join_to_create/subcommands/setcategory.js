import { PermissionFlagsBits } from "discord.js";
import DatabaseAPI from "../../../api/database-api.js";

export const permissions = [PermissionFlagsBits.ManageChannels];

export async function execute(interaction) {
    const category = interaction.options.getChannel("category");
    const guild = interaction.guild;
    await DatabaseAPI.update("GuildSettings", { guildId: guild.id }, { jtc_CategoryId: category.id });
}
