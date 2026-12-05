import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
    .setName("ping")
    .setDescription('Replies with "Pong!". Used for testing.');

export async function execute(interaction) {
    await interaction.reply("Pong!");
}
