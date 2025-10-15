import { config } from '../config';

const STACKOVERFLOW_API_URL = 'https://api.stackexchange.com/2.2';

export const getUser = async () => {
  const response = await fetch(`${STACKOVERFLOW_API_URL}/users/${config.stackoverflow.userId}?site=stackoverflow`);
  const data = await response.json();
  return data.items[0];
};