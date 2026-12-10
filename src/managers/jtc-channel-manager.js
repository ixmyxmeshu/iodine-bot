import { ChannelType, Events } from "discord.js";
import DatabaseAPI from "../api/database-api.js";

export const eventName = Events.VoiceStateUpdate;
export const isOnce = false;

async function addChannelToDatabase(guild, channel, member) {
    const query = { ownerId: member.id };
    await DatabaseAPI.update("JTCChannels", { guildId: guild.id, channelId: channel.id }, query);
}

async function createPersonalChannel(member, guild, categoryId) {
    const data = await DatabaseAPI.find("GuildUserData", { guildId: guild.id, userId: member.id }) ?? {};
    const channelData = {
        name: data.jtc_DefaultName ?? ((member.nickname ?? member.displayName) + "'s Channel"),
        type: ChannelType.GuildVoice,
        parent: categoryId
    };
    const channel = await guild.channels.create(channelData);
    await addChannelToDatabase(guild, channel, member);
    member.voice.setChannel(channel.id);
}

async function removePersonalChannel(guild, channelId, filter) {
    const guildChannels = guild.channels;
    const channel = guildChannels.cache.get(channelId);
    if (!channel || channel.members.first()) {
        return;
    }
    channel.delete();
    await DatabaseAPI.remove("JTCChannels", filter);
}

async function checkForChannelRemove(guild, channelId) {
    const filter = { 
        guildId: guild.id, 
        channelId: channelId 
    };
    const data = await DatabaseAPI.find("JTCChannels", filter);
    if (data) {
        await removePersonalChannel(guild, channelId, filter);
    }
}

export async function eventExecute(oldState, newState) {
    const guild = newState.guild ?? oldState.guild;
    if (!newState.channelId) {
        await checkForChannelRemove(guild, oldState.channelId);
        return;
    }
    const channelId = newState.channelId;
    const data = await DatabaseAPI.find("GuildSettings", { guildId: guild.id });
    if (data && "jtc_ChannelId" in data && "jtc_CategoryId" in data) {
        if (channelId != data.jtc_ChannelId) {
            return;
        }
        await createPersonalChannel(newState.member, guild, data.jtc_CategoryId);
    }
}
