import { config } from '../config';

const STEAM_API_URL = 'https://api.steampowered.com/ISteamUser';

export const getPlayerSummary = async () => {
  const response = await fetch(`${STEAM_API_URL}/GetPlayerSummaries/v0002/?key=${config.steam.apiKey}&steamids=${config.steam.username}`);
  const data = await response.json();
  return data.response.players[0];
};