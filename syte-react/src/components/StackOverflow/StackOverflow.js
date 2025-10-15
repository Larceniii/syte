import React, { useState, useEffect } from 'react';
import { getUser } from '../../services/stackoverflow';
import { config } from '../../config';
import './StackOverflow.css';

const StackOverflow = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      setUser(user);
    };

    fetchUser();
  }, []);

  if (!user) {
    return null;
  }

  return (
    <div className="profile-stackoverflow">
      <h2>Stack Overflow Profile</h2>
      <div className="profile-info">
        <a href={user.link} className="profile-avatar">
          <img src={user.profile_image} alt={user.display_name} />
        </a>
        <div className="profile-name">
          <h2><a href={user.link}>{user.display_name}</a></h2>
        </div>
        <div className="profile-description">{user.location}</div>
        <ul className="profile-stats">
          <li><span>Reputation:</span> <strong>{user.reputation}</strong></li>
          <li><span>Badges:</span> <strong>{Object.values(user.badge_counts).reduce((a, b) => a + b, 0)}</strong></li>
        </ul>
      </div>
    </div>
  );
};

export default StackOverflow;