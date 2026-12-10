import DatabaseAPI from "../../../api/database-api.js";

async function setChannelNameIfPossible(member, channelId, name, isDefault) {
    const guild = member.guild;
    const data = await DatabaseAPI.find("JTCChannels", { guildId: guild.id, channelId: channelId });
    if (!data || data.ownerId != member.id) {
        return;
    }
    const guildChannels = guild.channels;
    const channel = guildChannels.cache.get(channelId);
    channel.setName(name);
    if (isDefault) {
        await DatabaseAPI.update("GuildUserData", { guildId: guild.id, userId: member.id }, { jtc_DefaultName: name });
    }
}

export async function execute(interaction) {
    const name = interaction.options.getString("name");
    const isDefault = interaction.options.getBoolean("default");
    const member = interaction.member;
    const channelId = member.voice.channelId;
    if (!channelId) {
        return;
    }
    await setChannelNameIfPossible(member, channelId, name, isDefault);
}
