import React, { useState } from 'react';
import { Box, Divider, Typography } from '@mui/material';
import SportsbookOddsWrapper from './style';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import StatsIcon from '../../../assets/icons/Stats';
import LiveStreamIcon from '../../../assets/icons/Live-Stream';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';

const SportsbookOddsSection = ({ sportsbookAccordion = [] }) => {
  const [expandedPanels, setExpandedPanels] = useState(
    sportsbookAccordion.map((_, index) => `panel_Sportsbook_${index}`)
  );

  const handleChange = (panelId) => {
    setExpandedPanels((prev) => (prev.includes(panelId) ? prev.filter((id) => id !== panelId) : [...prev, panelId]));
  };

  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            {sportsbookAccordion.map((item, index) => {
              const panelId = `panel_Sportsbook_${index}`;
              return (
                <CustomAccordion
                  key={item.id || panelId}
                  panelId={panelId}
                  expanded={expandedPanels.includes(panelId)}
                  onChange={() => handleChange(panelId)}
                  titleText={item.title}
                  accordionContent={
                    <Box>
                      {item.oddsContent?.map((oddsItem, oddsIndex) => (
                        <Box key={oddsItem.id || oddsIndex} className="sportsbook-odds-grid">
                          <Typography variant="h6" className="odds-date-time-text">
                            {oddsItem.oddsDateTimeText}
                          </Typography>

                          <Box className="odds-market-name-box">
                            <Divider />
                            <Typography variant="h6" className="odds-market-name">
                              {oddsItem.oddsMarketName}
                            </Typography>
                            <Divider />
                          </Box>

                          <Box className="odds-teams-name-wrap">
                            <Box className="odds-teams-name-box">
                              <Typography variant="h5" className="odds-team-name">
                                {oddsItem.oddsTeamNameA}
                              </Typography>
                              <Typography variant="h5" className="odds-team-name">
                                {oddsItem.oddsTeamNameB}
                              </Typography>
                            </Box>

                            <Box className="odds-options-box">
                              <CustomButtonIcon>
                                <StatsIcon />
                              </CustomButtonIcon>
                              <CustomButtonIcon>
                                <LiveStreamIcon />
                              </CustomButtonIcon>
                            </Box>
                          </Box>

                          <Box className="odds-btn-box">
                            <BetPlaceButton text={oddsItem.oddsTeamNameA} value={oddsItem.oddsValueTeamA} />
                            <BetPlaceButton text={oddsItem.oddsTeamNameB} value={oddsItem.oddsValueTeamB} />
                          </Box>

                          <Box className="odds-markets-count-box">
                            <CustomButton buttonType="textButton">{oddsItem.oddsMarketCount}</CustomButton>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  }
                />
              );
            })}
          </Box>
        </Box>
      </Box>
    </SportsbookOddsWrapper>
  );
};

// ✅ New BetPlaceButton Component to Handle Individual Button Click State
const BetPlaceButton = ({ text, value }) => {
  const [isBetPlaced, setIsBetPlaced] = useState(false);

  const toggleBetPlaced = () => {
    setIsBetPlaced((prev) => !prev);
  };

  return (
    <CustomButton
      buttonType="quaternary"
      fullWidth
      className={isBetPlaced ? 'bet-place' : ''}
      onClick={toggleBetPlaced}
    >
      <Typography component="span">{text}</Typography>
      <Typography component="span" className="odds-value-text">
        {value}
      </Typography>
    </CustomButton>
  );
};

export default SportsbookOddsSection;
