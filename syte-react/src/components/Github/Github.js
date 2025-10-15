import React, { useState, useEffect } from 'react';
import { getRepos } from '../../services/github';
import { config } from '../../config';
import './Github.css';

const Github = () => {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    const fetchRepos = async () => {
      const repos = await getRepos(config.github.username);
      setRepos(repos);
    };

    fetchRepos();
  }, []);

  return (
    <div className="profile-repos">
      <h2>GitHub Repositories</h2>
      <ul>
        {repos.map(repo => (
          <li key={repo.id}>
            <a href={repo.html_url} className="profile-repo-name">{repo.name}</a>
            <p className="profile-repo-text">{repo.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Github;