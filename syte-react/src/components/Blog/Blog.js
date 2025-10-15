import React, { useState, useEffect } from 'react';
import { getPosts } from '../../services/wordpress';
import './Blog.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const posts = await getPosts();
      setPosts(posts);
    };

    fetchPosts();
  }, []);

  return (
    <div className="blog-section">
      {posts.map(post => (
        <article key={post.ID}>
          <hgroup>
            <h1><a href={post.URL} target="_blank" rel="noopener noreferrer">{post.title}</a></h1>
          </hgroup>
          <div className="entry-content" dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
      ))}
    </div>
  );
};

export default Blog;