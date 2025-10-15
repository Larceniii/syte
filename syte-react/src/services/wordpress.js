import { config } from '../config';

const WORDPRESS_API_URL = `https://public-api.wordpress.com/rest/v1/sites/${config.blog.wordpress.url}`;

export const getPosts = async () => {
  const response = await fetch(`${WORDPRESS_API_URL}/posts`);
  const data = await response.json();
  return data.posts;
};