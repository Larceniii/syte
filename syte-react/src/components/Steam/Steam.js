import React, { useState, useEffect } from 'react';
import { getPlayerSummary } from '../../services/steam';
import { config } from '../../config';
import './Steam.css';

const Steam = () => {
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    if (config.steam.apiKey) {
      const fetchPlayer = async () => {
        const player = await getPlayerSummary();
        setPlayer(player);
      };

      fetchPlayer();
    }
  }, []);

  if (!config.steam.apiKey) {
    return (
      <div className="steam-container">
        <h2>Steam</h2>
        <p>
          Please add your Steam API key to the `config.js` file to see your
          profile.
        </p>
      </div>
    );
  }

  if (!player) {
    return null;
  }

  return (
    <div className="profile-steam">
      <h2>Steam Profile</h2>
      <div className="profile-info">
        <a href={player.profileurl} className="profile-avatar">
          <img src={player.avatarfull} alt={player.personaname} />
        </a>
        <div className="profile-name">
          <h2><a href={player.profileurl}>{player.personaname}</a></h2>
        </div>
      </div>
    </div>
  );
};

export default Steam;