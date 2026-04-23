require('dotenv').config();
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [

new SlashCommandBuilder()
.setName('ping')
.setDescription('Test bot'),

new SlashCommandBuilder()
.setName('balance')
.setDescription('Check coins'),

new SlashCommandBuilder()
.setName('leaderboard')
.setDescription('Top players'),

new SlashCommandBuilder()
.setName('gamblestats')
.setDescription('View your stats'),

new SlashCommandBuilder()
.setName('die')
.setDescription('Dice game')
.addIntegerOption(o => o.setName('bet').setRequired(true).setDescription('Bet'))
.addIntegerOption(o => o.setName('num1').setRequired(true).setDescription('Number 1'))
.addIntegerOption(o => o.setName('num2').setRequired(true).setDescription('Number 2')),

new SlashCommandBuilder()
.setName('coinflip')
.setDescription('PvP coinflip')
.addUserOption(o => o.setName('opponent').setRequired(true).setDescription('Opponent'))
.addIntegerOption(o => o.setName('bet').setRequired(true).setDescription('Bet'))
.addStringOption(o =>
    o.setName('choice')
    .setRequired(true)
    .setDescription('heads or tails')
    .addChoices(
        { name: 'heads', value: 'heads' },
        { name: 'tails', value: 'tails' }
    )),

new SlashCommandBuilder()
.setName('give')
.setDescription('Admin give coins')
.addUserOption(o => o.setName('user').setRequired(true).setDescription('User'))
.addIntegerOption(o => o.setName('amount').setRequired(true).setDescription('Amount')),

new SlashCommandBuilder()
.setName('admin-remove')
.setDescription('Remove coins')
.addUserOption(o => o.setName('user').setRequired(true).setDescription('User'))
.addIntegerOption(o => o.setName('amount').setRequired(true).setDescription('Amount')),

new SlashCommandBuilder()
.setName('admin-reset')
.setDescription('Reset coins'),

new SlashCommandBuilder()
.setName('admin-rig')
.setDescription('Owner rig system')
.addUserOption(o => o.setName('user').setRequired(true).setDescription('User'))
.addStringOption(o =>
    o.setName('outcome')
    .setRequired(true)
    .setDescription('win or lose')
    .addChoices(
        { name: 'win', value: 'win' },
        { name: 'lose', value: 'lose' }
    )),

new SlashCommandBuilder()
.setName('raffle-create')
.setDescription('Create raffle')
.addStringOption(o => o.setName('name').setRequired(true).setDescription('Name'))
.addIntegerOption(o => o.setName('cost').setRequired(true).setDescription('Cost')),

new SlashCommandBuilder()
.setName('raffle-buy')
.setDescription('Buy tickets')
.addStringOption(o => o.setName('id').setRequired(true).setDescription('Raffle ID'))
.addIntegerOption(o => o.setName('tickets').setRequired(true).setDescription('Tickets')),

new SlashCommandBuilder()
.setName('raffle-draw')
.setDescription('Draw raffle')
.addStringOption(o => o.setName('id').setRequired(true).setDescription('Raffle ID')),

new SlashCommandBuilder()
.setName('raffle-list')
.setDescription('List raffles')

].map(c => c.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log('🔄 Registering commands...');

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );

        console.log('✅ Done');
    } catch (err) {
        console.error(err);
    }
})();