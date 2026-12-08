import { EmbedBuilder } from "discord.js";
import { baseLevelXP } from "../data/level-config.js";

function buildDescription(data) {
    let description = "This is the leaderboard of the most active users\non the server..\n\n... well since the leveling system was added...\n\n";
    for (let i = 0; i < 10; i++) {
        const workingData = data[i];
        if (!workingData) {
            break;
        }
        const level = workingData.level_Level ?? 0;
        const currentXP = workingData.level_XP ?? 0;
        const neededXP = baseLevelXP * Math.ceil((level + 1) / 10);
        description += "**[#" + (i + 1) + "]** <@" + workingData.userId + "> Level " + level + " @ " + currentXP + "/" + neededXP + " xp\n";
        if (i == 2 && data[i + 1]) {
            description += "\n";
        }
    }
    return description;
}

function build(guild, data) {
    const description = buildDescription(data);
    const embed = new EmbedBuilder()
        .setColor(0x0000ff)
        .setTitle("Level Leaderboard")
        .setDescription(description)
        .setThumbnail(guild.iconURL({ size: 64 }))
        .setTimestamp()
        .setFooter({ text: guild.name, iconURL: guild.iconURL() });
    return embed;
}

export default { build };
