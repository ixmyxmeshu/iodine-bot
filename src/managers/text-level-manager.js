import { Events } from "discord.js";
import DatabaseAPI from "../api/database-api.js";
import LevelUtils from "../utils/level-utils.js";

export const eventName = Events.MessageCreate;
export const isOnce = false;

export async function eventExecute(message) {
    const member = message.member;
    const guild = message.guild;
    const filter = { 
        guildId: guild.id, 
        userId: member.id 
    };
    const data = await DatabaseAPI.find("GuildUserData", filter);
    if (data && data.level_TextCooldown && Date.now() - data.level_TextCooldown < 30000) {
        return;
    }
    await DatabaseAPI.update("GuildUserData", filter, { level_TextCooldown: Date.now() });
    await LevelUtils.giveMemberXP(member, 60);
}
