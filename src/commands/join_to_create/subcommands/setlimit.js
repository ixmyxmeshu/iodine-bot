import DatabaseAPI from "../../../api/database-api.js";

async function setChannelLimitIfPossible(member, channelId, limit) {
    const guild = member.guild;
    const data = await DatabaseAPI.find("JTCChannels", { guildId: guild.id, channelId: channelId });
    if (!data || data.ownerId != member.id) {
        return;
    }
    const guildChannels = guild.channels;
    const channel = guildChannels.cache.get(channelId);
    channel.setUserLimit(limit);
}

export async function execute(interaction) {
    const limit = interaction.options.getInteger("limit");
    const member = interaction.member;
    const channelId = member.voice.channelId;
    if (!channelId) {
        return;
    }
    await setChannelLimitIfPossible(member, channelId, limit);
}
