import { Events } from "discord.js";
import LeaveEmbed from "../embeds/joins_and_leaves/leave-embed.js";
import JALUtils from "../utils/jal-utils.js";

export const eventName = Events.GuildMemberRemove;
export const isOnce = false;

export async function eventExecute(member) {
    await JALUtils.sendMessageInJALChannel(member, LeaveEmbed);
}
