/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable no-unused-vars */
import React from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, SvgIcon, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import i18next from 'i18next';
import { SidebarListWrapper } from './style';
import {
  AffiliateIcon,
  BonusesIcon,
  ChallengesIcon,
  ConciergeIcon,
  LiveSupportIcon,
  NFTIcon,
  PromotionsIcon,
  RacesIcon,
  RecentsIcon,
  ResponsibleGamblingIcon,
  TrophyIcon,
  VIPIcon,
} from '../../../assets/icons';
import Categories from './Categories';
import FavBtn from './FavBtn';
import OriginalCategoriesIcon from './OriginalCategoriesIcon';

const SidebarList = ({ toggleDrawer }) => {
  const Originals = useSelector((state) => state.casino.category.originalSubCategories);
  const userData = useSelector((state) => state.user.userData);

  const handleNavigate = () => {
    toggleDrawer();
  };

  return (
    <SidebarListWrapper>
      <Box className="side-navbar-box">
        <Box className="side-navbar-section">
          <FavBtn handleNavigate={handleNavigate} />
          <Accordion onClick={handleNavigate}>
            <AccordionSummary>
              <SvgIcon component="div" className="icon-box">
                <RecentsIcon />
              </SvgIcon>
              <Link to="/casino/recents" variant="caption" className="text">
                Recents
              </Link>
              {/* <Typography variant="caption" className="text">
              Recents
            </Typography> */}
            </AccordionSummary>
          </Accordion>
        </Box>

        <Box className="side-navbar-section">
          {Originals?.map((category) => (
            <Accordion defaultExpanded key={category?.name?.en} onClick={handleNavigate}>
              <AccordionSummary>
                <OriginalCategoriesIcon categoryName={category?.name?.en} />
                <Typography variant="caption" className="text">
                  {category?.name[i18next?.language]}
                </Typography>
              </AccordionSummary>

              <AccordionDetails>
                {category?.gameSubCategories?.map((subCat) => (
                  <Link
                    key={subCat?.gameSubCategoryId}
                    to={`/casino/${subCat?.name?.en}/${subCat?.gameSubCategoryId}`}
                    className="sub-item-link"
                  >
                    <SvgIcon component="div" className="icon-box">
                      <OriginalCategoriesIcon categoryName={subCat?.name?.en} />
                    </SvgIcon>
                    <Typography variant="caption" className="text">
                      {subCat?.name[i18next?.language]}
                    </Typography>
                  </Link>
                ))}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        <Box className="side-navbar-section">
          <Categories handleNavigate={handleNavigate} />
        </Box>

        {userData ? (
          <Box className="side-navbar-section">
            <Accordion onClick={handleNavigate}>
              <AccordionSummary>
                <Link to="/affiliate" className="sub-item-link">
                  <SvgIcon component="div" className="icon-box">
                    <AffiliateIcon />
                  </SvgIcon>
                  <Typography variant="caption" className="text">
                    Affiliate
                  </Typography>
                </Link>
              </AccordionSummary>
            </Accordion>
          </Box>
        ) : (
          ''
        )}

        <Box className="side-navbar-section">
          <Accordion onClick={handleNavigate}>
            <AccordionSummary>
              <Link to="/races" className="sub-item-link">
                <SvgIcon component="div" className="icon-box">
                  <TrophyIcon />
                </SvgIcon>
                <Typography variant="caption" className="text">
                  Races
                </Typography>
              </Link>
            </AccordionSummary>
          </Accordion>

          <Accordion onClick={handleNavigate}>
            <AccordionSummary>
              <Link to="/challenges" className="sub-item-link">
                <SvgIcon component="div" className="icon-box">
                  <ChallengesIcon />
                </SvgIcon>
                <Typography variant="caption" className="text">
                  Challenges
                </Typography>
              </Link>
            </AccordionSummary>
          </Accordion>

          <Accordion onClick={handleNavigate}>
            <AccordionSummary>
              <Link to="/airdrop" className="sub-item-link">
                <SvgIcon component="div" className="icon-box">
                  <ChallengesIcon />
                </SvgIcon>
                <Typography variant="caption" className="text">
                  Airdrop
                </Typography>
              </Link>
            </AccordionSummary>
          </Accordion>

          <Accordion onClick={handleNavigate}>
            <AccordionSummary>
              <SvgIcon component="div" className="icon-box">
                <NFTIcon />
              </SvgIcon>
              <Typography variant="caption" className="text">
                NFT
              </Typography>
            </AccordionSummary>
          </Accordion>
        </Box>

        <Box className="side-navbar-section">
          <Accordion>
            <AccordionSummary style={{ cursor: 'default' }}>
              <SvgIcon component="div" className="icon-box">
                <VIPIcon />
              </SvgIcon>
              <Typography variant="caption" className="text">
                VIP
              </Typography>
            </AccordionSummary>
          </Accordion>

          <Accordion>
            <AccordionSummary style={{ cursor: 'default' }}>
              <SvgIcon component="div" className="icon-box">
                <ConciergeIcon />
              </SvgIcon>
              <Typography variant="caption" className="text">
                Concierge
              </Typography>
            </AccordionSummary>
          </Accordion>
        </Box>

        <Box className="side-navbar-section">
          <Accordion defaultExpanded>
            <AccordionSummary>
              <SvgIcon component="div" className="icon-box">
                <PromotionsIcon />
              </SvgIcon>
              <Typography variant="caption" className="text">
                Promotions
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <AccordionSummary className="sub-item-link" style={{ cursor: 'default' }}>
                <SvgIcon component="div" className="icon-box">
                  <BonusesIcon />
                </SvgIcon>
                <Typography variant="caption" className="text">
                  Bonuses
                </Typography>
              </AccordionSummary>
              <AccordionSummary className="sub-item-link" style={{ cursor: 'default' }}>
                <SvgIcon component="div" className="icon-box">
                  <RacesIcon />
                </SvgIcon>
                <Typography variant="caption" className="text">
                  Races
                </Typography>
              </AccordionSummary>
            </AccordionDetails>
          </Accordion>
        </Box>

        <Box className="side-navbar-section">
          <Accordion onClick={handleNavigate}>
            <AccordionSummary style={{ cursor: 'default' }}>
              <SvgIcon component="div" className="icon-box">
                <ResponsibleGamblingIcon />
              </SvgIcon>
              <Typography onClick={handleNavigate} variant="caption" className="text">
                Responsible Gaming
              </Typography>
            </AccordionSummary>
          </Accordion>

          <Accordion>
            <AccordionSummary style={{ cursor: 'default' }}>
              <SvgIcon component="div" className="icon-box">
                <LiveSupportIcon />
              </SvgIcon>
              <Typography variant="caption" className="text">
                Live Support
              </Typography>
            </AccordionSummary>
          </Accordion>
        </Box>
      </Box>
    </SidebarListWrapper>
  );
};

export default SidebarList;
