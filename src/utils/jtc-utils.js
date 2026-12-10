import DatabaseAPI from "../../../api/database-api.js";

async function validateChannelChange(member, channelId) {
    const guild = member.guild;
    const data = await DatabaseAPI.find("JTCChannels", { guildId: guild.id, channelId: channelId });
    if (!data || data.ownerId != member.id) {
        return;
    }
    const guildChannels = guild.channels;
    return guildChannels.cache.get(channelId);
}

export default { validateChannelChange };
