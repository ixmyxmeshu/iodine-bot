import { EmbedBuilder } from "discord.js";

function build(member) {
    const user = member.user;
    const guild = member.guild;
    const embed = new EmbedBuilder()
        .setColor(0xff0000)
        .setTitle("See you soon!")
        .setAuthor({ name: "@" + user.username, iconURL: user.avatarURL({ size: 32 }) })
        .setDescription("it looks like **@" + user.username + "** has left us...\n... or was kicked\n\nif you were kicked idk if we wanna see you")
        .setThumbnail(user.avatarURL({ size: 64 }))
        .setTimestamp()
        .setFooter({ text: "Member count: " + guild.memberCount, iconURL: guild.iconURL() });
    return embed;
}

export default { build };
