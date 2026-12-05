import path from "node:path";
import fs from "node:fs";
import CmdErrorEmbed from "../embeds/cmd-error-embed.js";

async function executeCommand(interaction, command) {
    const permissions = command.permissions ?? [];
    const member = interaction.member;
    if (!member.permissions.has(permissions)) {
        await interaction.reply({ embeds: [CmdErrorEmbed.build("You don't have permission to run this command.")] });
        return;
    }
    try {
        await command.execute(interaction);
    } catch(err) {
        await interaction.reply({ embeds: [CmdErrorEmbed.build("Unknown error while running command.")] });
        console.error(err);
    }
}

async function executeImportedFile(interaction, filePath) {
    await import("file://" + filePath)
    .then(async command => {
        await executeCommand(interaction, command);
    });
}

async function transferToSubcommandExecute(dirName) {
    return async function(interaction) {
        const name = interaction.options.getSubcommand();
        const filePath = path.join(dirName, "subcommands", name + ".js");
        if (!fs.existsSync(filePath)) {
            return;
        }
        await executeImportedFile(interaction, filePath);
    }
}

function validateCommand(command) {
    if (!"data" in command || !"execute" in command) {
        return;
    }
    return command;
}

async function getMainCommandFile(foldersPath, folder) {
    const folderPath = path.join(foldersPath, folder);
    const folderFiles = fs.readdirSync(folderPath);
    for (const file of folderFiles) {
        if (!file.endsWith(".js")) {
            continue;
        }
        const filePath = path.join(folderPath, file);
        let foundCommand;
        await import("file://" + filePath)
        .then(command => {
            foundCommand = validateCommand(command);
        });
        return foundCommand;
    }
}

async function fetchCommands() {
    const fetchedCommands = [];
    const foldersPath = path.join(import.meta.dirname, "..", "commands");
    const folders = fs.readdirSync(foldersPath);
    for (const folder of folders) {
        const command = await getMainCommandFile(foldersPath, folder);
        if (!command) {
            continue;
        }
        fetchedCommands.push(command);
    }
    return fetchedCommands;
}

export default {
    executeCommand,
    transferToSubcommandExecute,
    fetchCommands
};
