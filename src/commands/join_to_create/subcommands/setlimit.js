import JTCUtils from "../../../utils/jtc-utils.js";

async function setChannelLimitIfPossible(member, channelId, limit) {
    const channel = await JTCUtils.validateChannelChange(member, channelId);
    if (!channel) {
        return;
    }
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
