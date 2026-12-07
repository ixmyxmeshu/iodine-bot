import { Client, Collection, GatewayIntentBits } from "discord.js";
import { token } from "./data/bot-secrets.js";
import path from "node:path";
import fs from "node:fs";
import CommandUtils from "./utils/command-utils.js";

const intents = [
    GatewayIntentBits.Guilds, 
    GatewayIntentBits.GuildMessages, 
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMembers
];
const client = new Client({ intents: intents });
client.commands = new Collection();
const fetchedCommands = await CommandUtils.fetchCommands();

function connectEventsIfAvailable(manager) {
    if (!("eventName" in manager) || !("eventExecute" in manager)) {
        return;
    }
    if (manager.isOnce) {
        client.once(manager.eventName, manager.eventExecute);
        return;
    }
    client.on(manager.eventName, manager.eventExecute);
}

function importManagers() {
    const managersPath = path.join(import.meta.dirname, "managers");
    const managersFiles = fs.readdirSync(managersPath);
    for (const file of managersFiles) {
        if (!file.endsWith(".js")) {
            continue;
        }
        const filePath = path.join(managersPath, file);
        import("file://" + filePath)
        .then(manager => {
            connectEventsIfAvailable(manager);
        });
    }
}

function main() {
    for (const command of fetchedCommands) {
        client.commands.set(command.data.name, command);
    }
    importManagers();
    client.login(token);
}
main();
