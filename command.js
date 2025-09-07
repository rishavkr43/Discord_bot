import { REST, Routes } from "discord.js";

require("dotenv").config();
const token = process.env.DISCORD_TOKEN;

const commands=[
    {
        name:"ping",
        description: "Replies with Pong!",
    },
    {
        name:"create",
        description: "Create a short URL",

    }
];
const rest = new REST({ version: '10' }).setToken(
    token
);

try {
  console.log('Started refreshing application (/) commands.');

  await rest.put(Routes.applicationCommands("1413813019909292142"), { body: commands });

  console.log('Successfully reloaded application (/) commands.');
} catch (error) {
  console.error(error);
}