import React, { useEffect, useState } from 'react';
import './home.scss';
import { useSelector } from 'react-redux';

import Lobby from 'pages/Casino/components/Lobby/index';
import ExploreSection from 'components/layout/ExploreSection/index';
import BannerSection from './components/BannerSection/index';
// import SportSection from './components/SportsSection/index';

const Home = () => {
  const { settingData } = useSelector((state) => state.general);

  useEffect(() => {
    document.title = 'Z50 | Online Casino & Sports Betting';
  }, [])

  return (
    <div className='main-layout-spacing' >
      <BannerSection
        bannerLogo={
          <img
            width="145px"
            src={
              settingData?.siteInformation?.logo
                ? settingData.siteInformation.logo
                : '/images/z50logo.png'
            }
            alt="Brand Logo"
          />
        }
      />

      {/* <LiveWins /> */}
      <ExploreSection />
      {/* <SportSection /> */}
      <Lobby />
    </div>
  );
};

export default Home;
