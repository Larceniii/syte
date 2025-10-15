import React, { useEffect } from 'react';
import { config } from '../../config';
import './Twitter.css';

const Twitter = () => {
  useEffect(() => {
    if (config.twitter.embedCode) {
      const script = document.createElement('script');
      script.src = 'https://platform.twitter.com/widgets.js';
      script.async = true;
      script.charset = 'utf-8';
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, []);

  if (!config.twitter.embedCode) {
    return (
      <div className="twitter-container">
        <h2>Twitter</h2>
        <p>
          Please add your Twitter embed code to the `config.js` file to see
          your feed.
        </p>
      </div>
    );
  }

  return (
    <div
      className="twitter-container"
      dangerouslySetInnerHTML={{ __html: config.twitter.embedCode }}
    />
  );
};

export default Twitter;