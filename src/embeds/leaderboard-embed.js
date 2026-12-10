import { EmbedBuilder } from "discord.js";
import { baseLevelXP } from "../data/level-config.js";
import DatabaseAPI from "../api/database-api.js";

async function getLevelValues(workingData) {
    const level = workingData.level_Level ?? 0;
    const currentXP = workingData.level_XP ?? 0;
    const neededXP = baseLevelXP * Math.ceil((level + 1) / 10);
    return { level, currentXP, neededXP };
}

async function addCallerToDescription(member, guild, data) {
    const userData = await DatabaseAPI.find("GuildUserData", { guildId: guild.id, userId: member.id });
    if (!userData || !("level_XP" in userData)) {
        return "";
    }
    for (let i = 0; i < data.length; i++) {
        const workingData = data[i];
        if (workingData.userId != userData.userId) {
            continue;
        }
        const { level, currentXP, neededXP } = await getLevelValues(workingData);
        return "\n" + "..and you're at **[#" + (i + 1) + "]** with Level " + level + " @ " + currentXP + "/" + neededXP + " xp";
    }
}

async function buildDescription(data, guild, member) {
    let description = "this is the leaderboard of the most active users\non the server..\n\n... well since the leveling system was added...\n\n";
    for (let i = 0; i < 10; i++) {
        const workingData = data[i];
        if (!workingData) {
            break;
        }
        const { level, currentXP, neededXP } = await getLevelValues(workingData);
        description += "**[#" + (i + 1) + "]** <@" + workingData.userId + "> Level " + level + " @ " + currentXP + "/" + neededXP + " xp\n";
        if (i === 2 && data[i + 1]) {
            description += "\n";
        }
    }
    description += await addCallerToDescription(member, guild, data);
    return description;
}

async function build(guild, member, data) {
    const description = await buildDescription(data, guild, member);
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
