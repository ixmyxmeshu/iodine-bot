import DatabaseAPI from "../../../api/database-api.js";
import LeaderboardEmbed from "../../../embeds/leaderboard-embed.js";

export async function execute(interaction) {
    const cursor = await DatabaseAPI.find("GuildUserData", {}, true);
    const data = await cursor.sort({ level_Level: -1, level_XP: -1 }).toArray();
    if (!data) {
        return;
    }
    await interaction.reply({ embeds: [await LeaderboardEmbed.build(interaction.guild, interaction.member, data)] });
}
