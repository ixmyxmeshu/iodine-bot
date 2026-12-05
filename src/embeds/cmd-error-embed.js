import { EmbedBuilder } from "discord.js";

function build(message) {
    const embed = new EmbedBuilder()
        .setColor(0xff0000)
        .setDescription("An error occurred: " + message)
        .setTimestamp()
        .setFooter({ text: "Command Error Embed", iconURL: "https://github.com/legacy-icons/famfamfam-silk/blob/master/src/exclamation.png?raw=true" });
    return embed;
}

export default { build };
