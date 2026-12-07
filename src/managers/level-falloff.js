import DatabaseAPI from "../api/database-api.js";
import { client } from "../managers/client-ready.js";
import { xpFalloff } from "../data/level-config.js";

async function decreaseMemberXPAndLevel(member) {
    const guild = member.guild;
    const filter = { guildId: guild.id, userId: member.id };
    const data = await DatabaseAPI.find("GuildUserData", filter);
    if (!data || !("level_XP" in data)) {
        return;
    }
    const newXP = Math.min(Math.max(data.level_XP - xpFalloff, 0), 99999999);
    await DatabaseAPI.update("GuildUserData", filter, { level_XP: newXP });
}

async function decreaseXPGlobally() {
    const guilds = client.guilds;
    guilds.cache.forEach(guild => {
        guild.members.cache.forEach(member => {
            decreaseMemberXPAndLevel(member);
        });
    });
}

function main() {
    setInterval(async () => await decreaseXPGlobally(), 3600000 * 24);
}
main();
