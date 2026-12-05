import { REST, Routes } from "discord.js";
import { token, appId, guildId } from "./data/bot-secrets.js";
import CommandUtils from "./utils/command-utils.js";

const rest = new REST().setToken(token);
const fetchedCommands = await CommandUtils.fetchCommands();
const restBody = [];

async function refreshCommands() {
    try {
        await rest.put(Routes.applicationGuildCommands(appId, guildId), { body: restBody });
    } catch(err) {
        console.error(err);
    }
}

async function main() {
    for (const command of fetchedCommands) {
        restBody.push(command.data.toJSON());
    }
    await refreshCommands();
}
await main();
