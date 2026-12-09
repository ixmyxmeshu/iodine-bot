import { EmbedBuilder } from "discord.js";

function buildDescription(data) {
    let description = "these are all the registered infractions for this user..\n... if this ain't empty that sucks man..\n\n";
    for (let i = 0; i < data.length; i++) {
        const workingData = data[i];
        description += "**[#" + (i + 1) + "]** " + workingData.type + " issued by <@" + workingData.modId + '> for "' + workingData.reason + '"\n';
    }
    if (data.length == 0) {
        description += "WOW! this person is completely clean! keep it up man!";
    }
    return description;
}

function build(member, data) {
    const user = member.user;
    const guild = member.guild;
    const description = buildDescription(data);
    const embed = new EmbedBuilder()
        .setAuthor({ name: "@" + user.username, iconURL: user.avatarURL() })
        .setColor(0x0000ff)
        .setDescription(description)
        .setThumbnail(user.avatarURL({ size: 64 }))
        .setTimestamp()
        .setFooter({ text: guild.name, iconURL: guild.iconURL() });
    return embed;
}

export default { build };
