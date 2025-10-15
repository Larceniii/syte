import { config } from '../config';

const GITHUB_API_URL = 'https://api.github.com';

export const getRepos = async () => {
  const response = await fetch(`${GITHUB_API_URL}/users/${config.github.username}/repos`);
  const data = await response.json();
  return data;
};