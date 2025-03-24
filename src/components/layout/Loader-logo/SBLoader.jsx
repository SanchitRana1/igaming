import React from 'react';
import loaderImage from '@assets/images/Betski.gif';
import LoaderContainer from './style';

const SBLoader = () => (
  <LoaderContainer>
    <div className="loader-parent-SB">
      <img className="loader-img" src={loaderImage} alt="Loading..." />
    </div>
  </LoaderContainer>
);

export default SBLoader;
