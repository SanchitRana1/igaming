import React, { useState } from 'react';
import './SideNavbarStyle.scss';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { sideNavBarContent } from './constant';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import SideMenuIcon from '../../../assets/icons/Side-Menu'
import CasinoIcon from '../../../assets/icons/Casino'

const slideVariants = {
  hidden: { opacity: 0, transition: { duration: 0.5 } },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

const SideNavbar = () => {
  const [isSideNavbarOpen, setIsSideNavbarOpen] = useState(true);

  const handleClickSideNavbarOpen = () => {
    setIsSideNavbarOpen(!isSideNavbarOpen);
  };

  return (
    <aside className={`sidenavbar-section ${isSideNavbarOpen ? 'sidenavbar-open' : ''}`}>
      <div className="sidenavbar-wrap">
        <div className="sidenavbar-header">
          <div className="menu-btn-box">
            <CustomButtonIcon onClick={handleClickSideNavbarOpen}>
              <SideMenuIcon />
            </CustomButtonIcon>
          </div>

          {isSideNavbarOpen ? (
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={slideVariants}
              className="btn-grp-box"
            >
              <CustomButton>Casino</CustomButton>
              <CustomButton>Sports</CustomButton>
            </motion.div>
          ) : null}
        </div>

        <div className="sidenavbar-body">
          {isSideNavbarOpen ? null : (
            <ul className="list-item-box">
              <li className="list-item">
                <NavLink to='/' className="nav-link">
                  <span className="icon-box">
                    <CasinoIcon />
                  </span>
                  {isSideNavbarOpen ? (
                    <motion.span
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={slideVariants}
                      className="text"
                    >
                      Casino
                    </motion.span>
                  ) : null}
                </NavLink>
              </li>

              <li className="list-item">
                <NavLink to='/' className="nav-link">
                  <span className="icon-box">
                    <CasinoIcon />
                  </span>
                  {isSideNavbarOpen ? (
                    <motion.span
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={slideVariants}
                      className="text"
                    >
                      Sports
                    </motion.span>
                  ) : null}
                </NavLink>
              </li>
            </ul>
          )}

          <div className="coin-status-wrap">
            <div className="coin-status-box">
              <div className="img-box">
                <img src={sideNavBarContent.coinImg} alt="Icon" />
              </div>

              <div className="text-box">
                <h5 className="title-text">Betski Coin</h5>
                <h6 className="subtitle-text">
                  $0.1000 <span>-1.23%</span>
                </h6>
              </div>
            </div>

            {isSideNavbarOpen ? (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={slideVariants}
                className="text-btn-box"
              >
                <CustomButton>Buy/Sell</CustomButton>
                <CustomButton>Dashboard</CustomButton>
              </motion.div>
            ) : (
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={slideVariants}
                className="icon-btn-box"
              >
                <CustomButtonIcon>
                  <img src={sideNavBarContent.buySellImg} alt="Icon" />
                </CustomButtonIcon>
                <CustomButtonIcon>
                  <img src={sideNavBarContent.dashboardImg} alt="Icon" />
                </CustomButtonIcon>
              </motion.div>
            )}
          </div>

          <ul className="list-item-box">
            {sideNavBarContent.primaryLinkContent.map((link) => (
              <li className="list-item" key={link}>
                <NavLink to={link.route} className="nav-link">
                  <span className="icon-box">{link.linkIcon}</span>
                  {isSideNavbarOpen ? (
                    <motion.span
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={slideVariants}
                      className="text"
                    >
                      {link.linkText}
                    </motion.span>
                  ) : null}
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="list-item-box">
            {sideNavBarContent.secondaryLinkContent.map((link) => (
              <li className="list-item" key={link}>
                <NavLink to={link.route} className="nav-link">
                  <span className="icon-box">{link.linkIcon}</span>
                  {isSideNavbarOpen ? (
                    <motion.span
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={slideVariants}
                      className="text"
                    >
                      {link.linkText}
                    </motion.span>
                  ) : null}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default SideNavbar;
