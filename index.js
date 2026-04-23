require('dotenv').config();

const {
    Client,
    GatewayIntentBits
} = require('discord.js');

const {
    getUser,
    updateUser,
    getAllUsers
} = require('./database');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// ================= COOLDOWN SYSTEM =================
const cooldowns = new Map();

// ================= READY =================
client.once('ready', () => {
    console.log(`🤖 Logged in as ${client.user.tag}`);
});

// ================= MESSAGE COINS SYSTEM =================
client.on('messageCreate', (message) => {

    if (message.author.bot) return;

    const userId = message.author.id;
    const now = Date.now();

    const last = cooldowns.get(userId);

    // 1 minute cooldown
    if (last && now - last < 60000) return;

    cooldowns.set(userId, now);

    const user = getUser(userId);

    user.balance += 5;

    updateUser(userId, user);

    console.log(`+5 coins -> ${message.author.tag}`);
});

// ================= COMMAND HANDLER =================
client.on('interactionCreate', async (interaction) => {

    if (!interaction.isChatInputCommand()) return;

    try {

        const cmd = interaction.commandName;

        // ================= PING =================
        if (cmd === 'ping') {
            return interaction.reply('🏓 Pong!');
        }

        // ================= BALANCE =================
        if (cmd === 'balance') {
            const u = getUser(interaction.user.id);
            return interaction.reply(`💰 Balance: ${u.balance}`);
        }

        // ================= DIE GAME =================
        if (cmd === 'die') {

            const bet = interaction.options.getInteger('bet');
            const n1 = interaction.options.getInteger('num1');
            const n2 = interaction.options.getInteger('num2');

            const u = getUser(interaction.user.id);

            if (u.balance < bet)
                return interaction.reply('❌ Not enough coins');

            u.balance -= bet;

            const roll = Math.floor(Math.random() * 6) + 1;

            if (roll === n1 || roll === n2) {
                u.balance += bet * 2;
            }

            updateUser(interaction.user.id, u);

            return interaction.reply(`🎲 Rolled: ${roll}`);
        }

        // ================= LEADERBOARD =================
        if (cmd === 'leaderboard') {

            const top = [...getAllUsers().entries()]
                .map(([id, u]) => ({ id, balance: u.balance }))
                .sort((a, b) => b.balance - a.balance)
                .slice(0, 10);

            const text = top.map((u, i) =>
                `${i + 1}. <@${u.id}> - 💰 ${u.balance}`
            ).join('\n');

            return interaction.reply(text);
        }

        // ================= GAMBLE STATS =================
        if (cmd === 'gamblestats') {

            const u = getUser(interaction.user.id);

            return interaction.reply(
                `📊 Wins: ${u.stats?.wins || 0}\nLosses: ${u.stats?.losses || 0}`
            );
        }

        // ================= GIVE (ADMIN) =================
        if (cmd === 'give') {

            const user = interaction.options.getUser('user');
            const amount = interaction.options.getInteger('amount');

            const u = getUser(user.id);
            u.balance += amount;

            updateUser(user.id, u);

            return interaction.reply(`💰 Gave ${amount} coins`);
        }

        // ================= ADMIN REMOVE =================
        if (cmd === 'admin-remove') {

            const user = interaction.options.getUser('user');
            const amount = interaction.options.getInteger('amount');

            const u = getUser(user.id);
            u.balance -= amount;

            updateUser(user.id, u);

            return interaction.reply(`❌ Removed ${amount} coins`);
        }

        // ================= RESET =================
        if (cmd === 'admin-reset') {

            for (const [id, u] of getAllUsers()) {
                u.balance = 0;
                updateUser(id, u);
            }

            return interaction.reply('🔄 Reset all coins to 0');
        }

        // ================= ADMIN RIG =================
        if (cmd === 'admin-rig') {

            const user = interaction.options.getUser('user');
            const outcome = interaction.options.getString('outcome');

            const u = getUser(user.id);

            if (outcome === 'win') u.balance += 1000;
            if (outcome === 'lose') u.balance = Math.max(0, u.balance - 1000);

            updateUser(user.id, u);

            return interaction.reply(`⚙️ Rigged ${user.username} -> ${outcome}`);
        }

    } catch (err) {
        console.error(err);
        return interaction.reply('❌ Error occurred');
    }
});

client.login(process.env.TOKEN);