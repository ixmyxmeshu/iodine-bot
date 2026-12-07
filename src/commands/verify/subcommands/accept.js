import { PermissionFlagsBits } from "discord.js";
import JoinEmbed from "../../../embeds/joins_and_leaves/join-embed.js";
import DatabaseAPI from "../../../api/database-api.js";
import JALUtils from "../../../utils/jal-utils.js";

export const permissions = [PermissionFlagsBits.Administrator];

async function giveUserVerifiedRole(member, guild, roleId) {
    const guildRoles = guild.roles;
    const role = guildRoles.cache.get(roleId);
    if (!role) {
        return;
    }
    member.roles.add(role);
    await JALUtils.sendMessageInJALChannel(member, JoinEmbed);
}

export async function execute(interaction) {
    const member = interaction.options.getMember("user");
    const guild = interaction.guild;
    const data = await DatabaseAPI.find("GuildSettings", { guildId: guild.id });
    if (!data || !("verify_RoleId" in data)) {
        return;
    }
    await giveUserVerifiedRole(member, guild, data.verify_RoleId);
}
