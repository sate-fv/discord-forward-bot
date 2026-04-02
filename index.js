console.log("TOKEN FROM ENV:", process.env.TOKEN);
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const SOURCE_GUILD_ID = "1328116008032141492";
const TARGET_CHANNEL_ID = "1489019381349482669";

client.on("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
  if (!message.guild) return;
  if (message.guild.id !== SOURCE_GUILD_ID) return;
  if (message.author.bot) return;

  const channel = client.channels.cache.get(TARGET_CHANNEL_ID);
  if (channel) {
    channel.send(`**${message.author.username}:** ${message.content}`);
  }
});

client.login(process.env.TOKEN);