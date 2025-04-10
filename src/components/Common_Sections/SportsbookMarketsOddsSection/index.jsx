import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import SportsbookMarketsOddsWrapper from './style';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import sportsbookMarketsPageTabsTextContent from '../../../pages/Sportsbook/SportsbookMarkets/components/MarketsTabContent/constant';

const SportsbookMarketsOddsSection = ({ sportsbookMarketsAccordion = [] }) => {
  const [expandedPanels, setExpandedPanels] = useState(
    sportsbookMarketsAccordion.map((_, index) => `panel_SportsbookMarkets_${index}`)
  );

  const handleChange = (panelId) => {
    setExpandedPanels((prev) => (prev.includes(panelId) ? prev.filter((id) => id !== panelId) : [...prev, panelId]));
  };

  return (
    <SportsbookMarketsOddsWrapper className="sportsbook-markets-odds-wrapper">
      <Box className="sportsbook-markets-odds-section">
        <Box className="sportsbook-markets-odds-wrap">
          <Box className="sportsbook-markets-odds-box">
            {sportsbookMarketsPageTabsTextContent.sportsbookMarketsOddsData.map((item, index) => {
              const panelId = `panel_SportsbookMarkets_${index}`;
              return (
                <CustomAccordion
                  key={panelId}
                  panelId={panelId}
                  expanded={expandedPanels.includes(panelId)}
                  onChange={() => handleChange(panelId)}
                  titleText={item.title}
                  accordionContent={
                    <Box className="sportsbook-markets-odds-container">
                      {item.oddsContent?.map((oddsItem, oddsIndex) => (
                        <React.Fragment key={oddsIndex}>
                          {(oddsItem.oddsLabelTextA || oddsItem.oddsLabelTextB || oddsItem.oddsLabelTextC) && (
                            <Box className="odds-labels-box">
                              {oddsItem.oddsLabelTextA && (
                                <Typography variant="h6" className="odds-label-text">
                                  {oddsItem.oddsLabelTextA}
                                </Typography>
                              )}
                              {oddsItem.oddsLabelTextB && (
                                <Typography variant="h6" className="odds-label-text">
                                  {oddsItem.oddsLabelTextB}
                                </Typography>
                              )}
                              {oddsItem.oddsLabelTextC && (
                                <Typography variant="h6" className="odds-label-text">
                                  {oddsItem.oddsLabelTextC}
                                </Typography>
                              )}
                            </Box>
                          )}

                          <Box className="sportsbook-markets-odds-grid">
                            {/* Odds Button A */}
                            {oddsItem.oddsBtnA?.some(
                              (btn) => btn.oddsTeamNameA || btn.oddsValueTeamA
                            ) && (
                                <Box className="odds-btn-box">
                                  {oddsItem.oddsBtnA.map((btnItem, btnIndex) => {
                                    if (!btnItem.oddsTeamNameA && !btnItem.oddsValueTeamA) return null;

                                    return (
                                      <React.Fragment key={`A-${btnIndex}`}>
                                        <BetPlaceButton
                                          text={btnItem.oddsTeamNameA}
                                          value={btnItem.oddsValueTeamA}
                                        />
                                      </React.Fragment>
                                    );
                                  })}
                                </Box>
                              )}

                            {/* Odds Button B */}
                            {oddsItem.oddsBtnB?.some(
                              (btn) => btn.oddsTeamNameB || btn.oddsValueTeamB
                            ) && (
                                <Box className="odds-btn-box">
                                  {oddsItem.oddsBtnB.map((btnItem, btnIndex) => {
                                    if (!btnItem.oddsTeamNameB && !btnItem.oddsValueTeamB) return null;

                                    return (
                                      <React.Fragment key={`B-${btnIndex}`}>
                                        <BetPlaceButton
                                          text={btnItem.oddsTeamNameB}
                                          value={btnItem.oddsValueTeamB}
                                        />
                                      </React.Fragment>
                                    );
                                  })}
                                </Box>
                              )}

                            {/* Odds Button C */}
                            {oddsItem.oddsBtnC?.some(
                              (btn) => btn.oddsTeamNameC || btn.oddsValueTeamC
                            ) && (
                                <Box className="odds-btn-box">
                                  {oddsItem.oddsBtnC.map((btnItem, btnIndex) => {
                                    if (!btnItem.oddsTeamNameC && !btnItem.oddsValueTeamC) return null;

                                    return (
                                      <React.Fragment key={`C-${btnIndex}`}>
                                        <BetPlaceButton
                                          text={btnItem.oddsTeamNameC}
                                          value={btnItem.oddsValueTeamC}
                                        />
                                      </React.Fragment>
                                    );
                                  })}
                                </Box>
                              )}
                          </Box>
                        </React.Fragment>
                      ))}
                    </Box>
                  }
                />
              );
            })}
          </Box>
        </Box>
      </Box>
    </SportsbookMarketsOddsWrapper>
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

export default SportsbookMarketsOddsSection;
