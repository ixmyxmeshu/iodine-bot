import { PermissionFlagsBits } from "discord.js";
import DatabaseAPI from "../../../api/database-api.js";

export const permissions = [PermissionFlagsBits.ManageRoles];

export async function execute(interaction) {
    const role = interaction.options.getRole("role");
    const guild = interaction.guild;
    await DatabaseAPI.update("GuildSettings", { guildId: guild.id }, { verify_RoleId: role.id });
}
