import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}>`)
        }
    });

    app.message('Pizza', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say('Pizza? I LOVE PIZZA! <@${message.user}> YUM YUM YUM YUMMY')
        }
    })

    app.message('Salad', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say('Salad? That is a great power food')
        }
    })
    app.command('/food', async ({ command, ack, respond }) => {
        await ack();

        await respond(`FOOD WHERE! I'M SO HUNGRY FOR PIZZA!!!`)
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!')
})();