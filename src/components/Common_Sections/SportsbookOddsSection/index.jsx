import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SportsbookOddsWrapper from './style';
import CustomAccordion from '../../Common_UI/CustomAccordion/CustomAccordion';
import CustomButtonIcon from '../../Common_UI/CustomButton/CustomButtonIcon';
import StatsIcon from '../../../assets/icons/Stats';
import LiveStreamIcon from '../../../assets/icons/Live-Stream';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import Markets from '../../../pages/Sportsbook/Home/Matches/Markets';
import { navigateToPage } from '../../../helpers/store-operations';
import CaretLeftIcon from '../../../assets/icons/Caret-Left';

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
  const { t } = useTranslation();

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
                  <Box className="odds-match-about-box">
                    {isLive ? (
                      <Box className="status-box">
                        <Typography component="span" className="live-label">
                          {t('live')}
                        </Typography>
                        <Typography component="span" className="live-status">
                          {`${matchStatus || ''} ${min ? `/ ${min}'` : ''}`}
                        </Typography>
                      </Box>
                    ) : (
                      <Typography variant="h6" className="odds-date-time-text">
                        {formattedDate}
                      </Typography>
                    )}

                    <Typography component="span" className="country-name">
                      {countryName}
                    </Typography>
                  </Box>

                  <Box className="odds-teams-name-wrap">
                    <Box className="odds-teams-name-box">
                      <Box className="text-box">
                        <Typography variant="h5" className="odds-team-name">
                          {homeTeamName?.team?.teamName?.en}
                        </Typography>
                        <CaretLeftIcon className="odds-arrow-icon" />
                      </Box>

                      <Box className="text-box">
                        <Typography variant="h5" className="odds-team-name">
                          {awayTeamName?.team?.teamName?.en}
                        </Typography>
                        <CaretLeftIcon className="odds-arrow-icon" />
                      </Box>
                    </Box>

                    <Box className="odds-scores-wrap">
                      <Box className="odds-score-box">
                        <Typography variant="h6" className="score-text">
                          2
                        </Typography>
                        <Typography variant="h6" className="score-text">
                          4
                        </Typography>
                      </Box>

                      <Box className="odds-score-box">
                        <Typography variant="h6" className="score-text highlighted-score">
                          4
                        </Typography>
                        <Typography variant="h6" className="score-text highlighted-score">
                          8
                        </Typography>
                      </Box>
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

                  <Box className="odds-markets-count-box">
                    <CustomButton
                      buttonType="secondary"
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
                      sx={{ minHeight: 'unset !important', padding: '0.125rem 0.375rem!important' }}
                    >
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
