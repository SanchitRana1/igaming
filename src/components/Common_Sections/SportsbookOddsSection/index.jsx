import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SportsbookOddsWrapper from './style';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import StatsIcon from '../../../assets/icons/Stats';
import LiveStreamIcon from '../../../assets/icons/Live-Stream';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import Markets from '../../../pages/Sportsbook/Home/Matches/Markets';
import { navigateToPage } from '../../../helpers/store-operations';

const SportsbookOddsSection = ({
  title,
  matchId,
  marketsLength,
  matchStatus,
  homeTeamName,
  awayTeamName,
  formattedDate,
  min,
  countryName,
  isLive,
  betStatus,
  matchDetails,
  providerMatchId,
}) => {
  const panelId = `panel_Sportsbook_${matchId}`;
  const [expandedPanels, setExpandedPanels] = useState([panelId]);
  const navigate = useNavigate();

  const handleToggle = (id) => {
    setExpandedPanels((prev) => (prev.includes(id) ? prev.filter((panel) => panel !== id) : [...prev, id]));
  };

  return (
    <SportsbookOddsWrapper className="sportsbook-odds-wrapper">
      <Box className="sportsbook-odds-section">
        <Box className="sportsbook-odds-wrap">
          <Box className="sportsbook-odds-box">
            <CustomAccordion
              key={panelId}
              panelId={panelId}
              expanded={expandedPanels.includes(panelId)}
              onChange={() => handleToggle(panelId)}
              titleText={title}
              accordionContent={
                <Box className="sportsbook-odds-grid">
                    <Typography variant="h6" className="odds-date-time-text">
                      <>
                        {isLive ? (
                          <>
                            <Typography component="span" className="live-text">
                              Live
                            </Typography>
                            <Typography
                              component="span"
                              className="live-status"
                            >{`${matchStatus || ''} ${min ? `/ ${min}'` : ''}`}</Typography>
                          </>
                        ) : (
                          formattedDate
                        )}
                        <Typography component="span" className="country-name">
                          {countryName}
                        </Typography>
                      </>
                    </Typography>

                    <Box className="odds-teams-name-wrap">
                      <Box className="odds-teams-name-box">
                        <Typography variant="h5" className="odds-team-name">
                          {homeTeamName?.team?.teamName?.en}
                        </Typography>
                        <Typography variant="h5" className="odds-team-name">
                          {awayTeamName?.team?.teamName?.en}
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

                    {/* <Box className="odds-btn-box">
                      <BetPlaceButton text={homeTeamName} value={4.6} />
                      <BetPlaceButton text={awayTeamName} value={3.4} />
                    </Box> */}
                    {/* <Box className="odds-btn-box"> */}

                    <Markets
                      match={matchDetails}
                      market={matchDetails?.matchMarkets}
                      betStatus={betStatus}
                      isLive={isLive}
                    />
                    {/* </Box>  */}

                    <Box
                      className="odds-markets-count-box"
                      onClick={() =>
                        navigateToPage(
                          '/sportsbook/event',
                          {
                            matchId,
                            // sportId,
                            isLive,
                            providerMatchId,
                          },
                          navigate
                        )
                      }
                    >
                      <CustomButton buttonType="textButton">
                        {marketsLength === 0 ? marketsLength : `+${marketsLength}`}
                      </CustomButton>
                    </Box>
                  </Box>
              }
            />
          </Box>
        </Box>
      </Box>
    </SportsbookOddsWrapper>
  );
};

// const BetPlaceButton = ({ text, value }) => {
//   const [isBetPlaced, setIsBetPlaced] = useState(false);

//   const toggleBetPlaced = () => {
//     setIsBetPlaced((prev) => !prev);
//   };

//   return (
//     <CustomButton
//       buttonType="quaternary"
//       fullWidth
//       className={isBetPlaced ? 'bet-place' : ''}
//       onClick={toggleBetPlaced}
//     >
//       <Typography component="span">{text}</Typography>
//       <Typography component="span" className="odds-value-text">
//         {value}
//       </Typography>
//     </CustomButton>
//   );
// };

export default SportsbookOddsSection;
