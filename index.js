const { Client, GatewayIntentBits, ChannelType, PermissionFlagsBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent,
  ]
});

const TOKEN = 'MTUwODQzMTkyNDU2ODUyMjg0Mw.GrNteY.Fh0U9EoFaRfB_1pgKNj32ic8B6cW8aATlUlKus';
const CHANNEL_ID = '1508429716758200460';

client.once('ready', () => {
  console.log(Bot pornit ca ${client.user.tag});
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isButton()) return;
  if (interaction.customId === 'buy_product') {

    const thread = await interaction.channel.threads.create({
      name: RA Order @${interaction.user.username},
      type: ChannelType.PrivateThread,
      invitable: false,
    });

    await thread.members.add(interaction.user.id);

    await interaction.reply({
      content: ✅ Comanda ta a fost creată: ${thread},
      ephemeral: true
    });

    await thread.send(
      👋 Salut <@${interaction.user.id}>!\n\nUn staff te va contacta în curând pentru comanda ta. 🎮
    );
  }
});

client.login(TOKEN);