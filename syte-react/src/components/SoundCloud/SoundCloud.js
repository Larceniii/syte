import React from 'react';
import { config } from '../../config';
import './SoundCloud.css';

const SoundCloud = () => {
  if (!config.soundcloud.embedCode) {
    return (
      <div className="soundcloud-container">
        <h2>SoundCloud</h2>
        <p>
          Please add your SoundCloud embed code to the `config.js` file to see
          your feed.
        </p>
      </div>
    );
  }

  return (
    <div
      className="soundcloud-container"
      dangerouslySetInnerHTML={{ __html: config.soundcloud.embedCode }}
    />
  );
};

export default SoundCloud;