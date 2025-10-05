const { Client, GatewayIntentBits } = require("discord.js");
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

client.once("ready", () => {
  console.log(`✅ Bot zalogowany jako ${client.user.tag}`);
});

// prosta komenda ping
client.on("messageCreate", message => {
  if(message.content === "!ping") message.reply("Pong!");
});

client.login(process.env.TOKEN);
