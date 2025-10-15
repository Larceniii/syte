import React from 'react';
import { config } from '../../config';
import './Header.css';

const Header = () => {
  return (
    <header className="main-header">
      <hgroup>
        <div className="picture">
          <a href="/" rel="home">
            <span className="visually-hidden">Home</span>
          </a>
        </div>
        <h1>{config.name}</h1>
        <h2>{config.tagline}</h2>
      </hgroup>
      <nav>
        <ul className="main-nav">
          <li><a href="/" id="home-link">Home</a></li>
          <li><a href="http://twitter.com/#!/larceniii" id="twitter-link">Twitter</a></li>
          <li><a href="http://github.com/larceniii" id="github-link">Github</a></li>
          <li><a href="https://foursquare.com/user/8786308" id="foursquare-link">Foursquare</a></li>
          <li><a href="http://soundcloud.com/jason-gr33n" id="soundcloud-link">Soundcloud</a></li>
          <li><a href="http://steamcommunity.com/id/Kill4Play" id="steam-link">Steam</a></li>
          <li><a href="mailto:support@city.cx?subject=Hello" id="contact-link">Contact</a></li>
        </ul>
      </nav>
      <a href="https://github.com/larceniii/" className="fork-me">Fork me on Github</a>
    </header>
  );
};

export default Header;