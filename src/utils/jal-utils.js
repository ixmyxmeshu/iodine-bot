import DatabaseAPI from "../api/database-api.js";

async function sendJALMessage(member, guild, channelId, Embed) {
    const guildChannels = guild.channels;
    const channel = guildChannels.cache.get(channelId);
    if (!channel || !"build" in Embed) {
        return;
    }
    channel.send({ embeds: [Embed.build(member)] });
}

async function sendMessageInJALChannel(member, Embed) {
    const guild = member.guild;
    const data = await DatabaseAPI.find("GuildSettings", { guildId: guild.id });
    if (!data || !"jal_ChannelId" in data) {
        return;
    }
    await sendJALMessage(member, guild, data.jal_ChannelId, Embed);
}

export default { sendMessageInJALChannel };
