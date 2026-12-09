import { PermissionFlagsBits } from "discord.js";
import DatabaseAPI from "../../../api/database-api.js";
import InfractionsEmbed from "../../../embeds/infractions-embed.js";

export const permissions = [PermissionFlagsBits.KickMembers];

export async function execute(interaction) {
    const member = interaction.options.getMember("user");
    const cursor = await DatabaseAPI.find("Infractions", { userId: member.id }, true);
    const data = await cursor.toArray();
    await interaction.reply({ embeds: [InfractionsEmbed.build(member, data)] });
}
