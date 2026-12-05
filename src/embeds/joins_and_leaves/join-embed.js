import { EmbedBuilder } from "discord.js";

function build(member) {
    const user = member.user;
    const guild = member.guild;
    const embed = new EmbedBuilder()
        .setColor(0x00ff00)
        .setTitle("Welcome, you're officially insane!!")
        .setAuthor({ name: "@" + user.username, iconURL: user.avatarURL({ size: 32 }) })
        .setDescription("this user was officially verified and accepted\n.. *we sure hope you behavel...*\n\nplease make sure to check out **#server-rules**\nso we don't have to *deal* with you silently..\n\nokay that's all, have fun!")
        .setThumbnail(user.avatarURL({ size: 64 }))
        .setTimestamp()
        .setFooter({ text: "Member count: " + guild.memberCount, iconURL: guild.iconURL() });
    return embed;
}

export default { build };
