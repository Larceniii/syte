import React from 'react';
import Layout from './components/Layout/Layout';
import Blog from './components/Blog/Blog';
import Twitter from './components/Twitter/Twitter';
import Github from './components/Github/Github';
import StackOverflow from './components/StackOverflow/StackOverflow';
import SoundCloud from './components/SoundCloud/SoundCloud';
import Steam from './components/Steam/Steam';

const App = () => {
  return (
    <Layout>
      <Blog />
      <Twitter />
      <Github />
      <StackOverflow />
      <SoundCloud />
      <Steam />
    </Layout>
  );
};

export default App;