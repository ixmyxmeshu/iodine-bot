import { PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import DatabaseAPI from "../../api/database-api.js";

export const permissions = [PermissionFlagsBits.KickMembers];

export const data = new SlashCommandBuilder()
    .setName("warn")
    .setDescription("Warns the specified user.")
    .addUserOption(option => option
        .setName("user")
        .setDescription("The person to warn.")
        .setRequired(true)
    )
    .addStringOption(option => option
        .setName("reason")
        .setDescription("The reason for the moderation action.")
    );

export async function execute(interaction) {
    const member = interaction.options.getMember("user");
    const reason = interaction.options.getString("reason") ?? "No reason was provided.";
    const guild = interaction.guild;
    const moderator = interaction.member;
    const query = {
        modId: moderator.id,
        type: "warning",
        reason: reason
    };
    await DatabaseAPI.update("Infractions", { guildId: guild.id, userId: member.id }, query);
}
