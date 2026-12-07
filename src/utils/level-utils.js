import DatabaseAPI from "../api/database-api.js";

async function giveMemberXP(member, amount) {
    const guild = member.guild;
    const filter = { 
        guildId: guild.id, 
        userId: member.id 
    };
    const data = await DatabaseAPI.find("GuildUserData", filter);
    let currentXP;
    if (!data || !("level_XP" in data)) {
        currentXP = 0;
    }
    currentXP = currentXP ?? data.level_XP;
    await DatabaseAPI.update("GuildUserData", filter, { level_XP: currentXP + amount });
}

export default { giveMemberXP };
