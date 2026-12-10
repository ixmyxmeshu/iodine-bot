import DatabaseAPI from "../../../api/database-api.js";
import JTCUtils from "../../../utils/jtc-utils.js";

async function setChannelNameIfPossible(member, channelId, name, isDefault) {
    const channel = await JTCUtils.validateChannelChange(member, channelId);
    const guild = member.guild;
    if (!channel) {
        return;
    }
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
