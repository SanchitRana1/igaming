/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import './exploreSection.scss';
// import { CasinoMenuIcon } from 'components/ui-kit/Icons/iconComponents/CasinoMenuIcon'
import webIcon from 'components/ui-kit/Icons/svg/web.svg';
import tabletennis from 'components/ui-kit/Icons/svg/tableTennisB.svg';
import fifa from 'components/ui-kit/Icons/svg/fifaB.svg';
import basketball from 'components/ui-kit/Icons/svg/basketballB.svg';
import icehockey from 'components/ui-kit/Icons/svg/iceHockeyB.svg';
import volleyball from 'components/ui-kit/Icons/svg/volleyballB.svg';
import { ROUTE_PATHS } from 'constants/index';
import { SportsBookGreyIcon } from 'components/ui-kit/Icons/iconComponents/SportsBookGreyIcon';
import { LoyaltyBonusIcon } from 'components/ui-kit/Icons/iconComponents/LoyaltyBonusIcon';
// import { CasinoGreyIcon } from 'components/ui-kit/Icons/iconComponents/CasinoGreyIcon';
import { SPORTBOOK_ROUTES } from 'SportsBookNode/utils/common/routes';
import { CasinoOutlined } from "@mui/icons-material/index";
import reward from '../../../assets/images/reward.png';
import reward1 from '../../../assets/images/reward1.png';
import reward2 from '../../../assets/images/reward2.png';
import reward3 from '../../../assets/images/reward3.png';
import reward4 from '../../../assets/images/reward4.png';
// import {useNavigate } from 'react-router-dom'



const ExploreSection = () => (
  <section className="explore-section">
    <div className="inner-heading">
      <h4>
        <img src={webIcon} alt="webIcon" /> EXPLORE betski
      </h4>
    </div>

    <div className="d-flex align-items-center flex-wrap justify-content-between explore-detail">
      <div className="explore-content">
        <div className="d-flex align-items-center gap-2">
          <span className="heading-icon">
            <CasinoOutlined />
          </span>
          <span>Casino</span>
        </div>
        <p>
          Discover betski exclusive games as well as 10,000+ classic casino games.
        </p>

      
        <div className="d-flex align-items-center justify-content-between image-section casino-image-icons">
          <ul className="d-flex align-items-center gap-3 gap-casino mb-0">
            <li>
              <a >
                <img
                  src="/images/outputSlotImage.png"
                  alt="crash-viva"
                />
              </a>
            </li>
            <li>
              <a >
                <img
                  src="/images/casinoHeart.png"
                  alt="dice-viva"
                />
              </a>
            </li>
             <li>
              <a >
                <img
                  src="/images/casinoChips.png"
                  alt="crash-viva"
                />
              </a>
            </li>
           <li>
              <a >
                <img
                  src="/images/casinoTwoHearts.png"
                  alt="dice-viva"
                />
              </a>
            </li>

            <li>
              <a >
                <img
                  src="/images/casinoTrippleSeven.png"
                  alt="crash-viva"
                />
              </a>
            </li>
          </ul>
            <a href={ROUTE_PATHS.CASINO} className="heading-link">
            View All
          </a>
       
        </div>
      </div>

      <div className="explore-content">
        <div className="d-flex align-items-center gap-2">
          <span className="heading-icon">
            <SportsBookGreyIcon />
          </span>
          <span>Sportsbook </span>
        </div>
        <p>
        Your ticket to the thrill of the game — place your bets here today!
        </p>
        <div className="d-flex align-items-center justify-content-between image-section sports-book-icon">
          <ul className="d-flex align-items-center gap-2 mb-0">
            <li>
              <a >
                <img src={tabletennis} alt="tabletennis" />
              </a>
            </li>
            <li>
              <a >
                <img src={fifa} alt="fifa" />
              </a>
            </li>
            <li>
              <a >
                <img src={basketball} alt="basketball" />
              </a>
            </li>
            <li>
              <a >
                <img src={icehockey} alt="icehockey" />
              </a>
            </li>

            <li>
              <a >
                <img src={volleyball} alt="volleyball" />
              </a>
            </li>
          </ul>
          <a href={SPORTBOOK_ROUTES?.HOMEPAGE} className="heading-link">
            View All
          </a>
        </div>
      </div>

      <div className="explore-content">
        <div className="d-flex align-items-center gap-2">
          <span className="heading-icon">
            <LoyaltyBonusIcon />
          </span>
          <span>Rewards</span>
        </div>
        <p>
        Kick off your journey with us to enjoy joining bonus and get rewards
        </p>
        <div className="d-flex align-items-center justify-content-between image-section">
          <ul className="d-flex align-items-center gap-2 mb-0">
            <li>
              <a >
                <img src={reward} alt="reward" />
              </a>
            </li>
            <li>
              <a >
                <img src={reward1} alt="reward1" />
              </a>
            </li>
            <li>
              <a >
                <img src={reward2} alt="reward2" />
              </a>
            </li>
            <li>
              <a >
                <img src={reward3} alt="reward3" />
              </a>
            </li>

            <li>
              <a >
                <img src={reward4} alt="reward4" />
              </a>
            </li>
          </ul>
          <a  className="heading-link">
            View All
          </a>
        </div>
      </div>
    </div>
  </section>
)

export default ExploreSection;
