import { ActivityType, Events } from "discord.js";
import { activity, status } from "../data/presence-config.js";

export const eventName = Events.ClientReady;
export const isOnce = true;

export let client;

export function eventExecute(readyClient) {
    const presenceData = {
        activities: [{ name: activity, type: ActivityType.Custom }],
        status: status
    };
    readyClient.user.setPresence(presenceData);
    client = readyClient;
}
