import DatabaseAPI from "../api/database-api.js";
import { baseLevelXP } from "../data/level-config.js";

async function levelUpIfAvailable(newXP, data, filter) {
    let level = 1;
    if (data && "level_Level" in data) {
        level = data.level_Level + 1;
    }
    const multiplier = Math.ceil(level / 10);
    const neededXP = baseLevelXP * multiplier;
    if (newXP < neededXP) {
        return newXP;
    }
    await DatabaseAPI.update("GuildUserData", filter, { level_Level: level });
    return newXP - neededXP;
}

async function giveMemberXP(member, amount) {
    const guild = member.guild;
    const filter = { 
        guildId: guild.id, 
        userId: member.id
    };
    const data = await DatabaseAPI.find("GuildUserData", filter);
    let currentXP = 0;
    if (data && "level_XP" in data) {
        currentXP = data.level_XP;
    }
    const newXP = await levelUpIfAvailable(currentXP + amount, data, filter);
    await DatabaseAPI.update("GuildUserData", filter, { level_XP: newXP });
}

export default { giveMemberXP };
