import { Events } from "discord.js";
import CommandUtils from "../utils/command-utils.js";

export const eventName = Events.InteractionCreate;
export const isOnce = false;

export async function eventExecute(interaction) {
    if (!interaction.isChatInputCommand()) {
        return;
    }
    const client = interaction.client;
    const command = client.commands.get(interaction.commandName);
    if (!command) {
        return;
    }
    await CommandUtils.executeCommand(interaction, command);
}
