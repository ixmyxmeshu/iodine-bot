import { ChannelType } from "discord.js";
import { client } from "../managers/client-ready.js";
import LevelUtils from "../utils/level-utils.js";

function giveVoiceXP(channel) {
    const guild = channel.guild;
    if (channel.type != ChannelType.GuildVoice) {
        return;
    }
    channel.members.forEach(async member => {
        if (member.voice.selfMute || member.voice.selfDeaf || channel.id == guild.afkChannelId || !channel.members.at(1)) {
            return;
        }
        await LevelUtils.giveMemberXP(member, 20);
    });
}

async function checkAllVoiceChannels() {
    const guilds = client.guilds;
    guilds.cache.forEach(guild => {
        guild.channels.cache.forEach(channel => {
            giveVoiceXP(channel);
        });
    });
}

function main() {
    setInterval(async () => await checkAllVoiceChannels(), 60000);
}
main();
