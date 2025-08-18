import React, {
  useMemo,
  // useState
} from 'react';
import { Box, Typography } from '@mui/material';
// import dayjs from 'dayjs';
// import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import CustomButton from '../CustomButton/CustomButton';
import DotIcon from '../../../assets/icons/Dot';
import SportCardWrapper from './style';
import {
  getEventTeams,
  // getFormattedOutcomes
} from '../../../helpers/sportsBookHelper';
// import Markets from '../../../pages/Sportsbook/Home/Matches/Markets';
// import Outcome from '../../../pages/Sportsbook/Home/Matches/Outcome';
// import LockIcon from '../../../assets/icons/Lock';
import Markets from '../../../pages/Sportsbook/Home/Matches/Markets';
import { navigateToPage } from '../../../helpers/store-operations';

const CustomSportCard = ({
  matchTitle,
  // teamNameA,
  // teamNameB,
  // scoreText,
  // scoreSubtext,
  // oddsList = [],
  // oddsMarketsCount = 0,
  //  matchDate,
  teams,
  marketsLength,
  matchId,
  // isLive,
  // sportId,
  providerMatchId,
  // matchTime,
  // matchStatus = '',
  // countryName = '',
  matchDetails,
  // matchScore,
  // key,
  sportInfo,
}) => {
  const { homeTeamName, awayTeamName } = useMemo(() => getEventTeams(teams), [teams]);
  // console.log("matchDetails", matchDetails)
  // const market = matchDetails?.matchMarkets?.[0] || matchDetails?.matchMarkets
  // const outcomes = getFormattedOutcomes(market?.outcome, false, false);
  // const { i18n } = useTranslation();
  const navigate = useNavigate();
  const isConnectionActive = useSelector((state) => state.sportsbook.setting.isConnectionActive);
  const betStatus = isConnectionActive === false ? false : `${matchDetails?.betStatus}` === '1';
  const isLive = `${matchDetails?.status}` === '1' && matchDetails?.isLive;
  const parsedScore = typeof matchDetails?.score === 'string' ? JSON.parse(matchDetails?.score) : matchDetails?.score;
  const periods = parsedScore?.periods || [];
  const getCurrentPeriod = (latestScore) => {
    if (!Array.isArray(latestScore) || latestScore?.length === 0) return null;

    const current = latestScore?.[latestScore.length - 1];

    return {
      setOrHalf: current?.matchStatusCode?.en || `Set ${current?.number}`,
      homeScore: current?.homeScore,
      awayScore: current?.awayScore,
    };
  };

  const currentPeriod = getCurrentPeriod(periods);

  return (
    <SportCardWrapper
      className="sport-card"
      sx={{ cursor: 'pointer' }}
      onClick={() =>
        navigateToPage(
          '/sportsbook/event',
          {
            matchId,
            isLive,
            providerMatchId,
          },
          navigate
        )
      }
    >
      <Box className="sport-card-header">
        <Typography variant="h6" className="sport-name">
          {matchTitle}
        </Typography>
        <Typography component="span" className="live-label">
          <DotIcon />
          Live
        </Typography>
      </Box>

      <Box className="sport-card-body">
        <Box className="sport-details-box">
          <Box className="team-content-box">
            <Box className="team-logo-box">
              <img src={sportInfo?.iconUrl} alt={`${sportInfo?.sportName?.en} logo`} />
            </Box>
            <Typography variant="h6" className="team-name">
              {homeTeamName}
            </Typography>
          </Box>

          <Box className="score-content-box">
            <Typography variant="h5" className="score-text">
              {/* {scoreText} */}

              {/* {`${currentPeriod?.homeScore} : ${currentPeriod?.awayScore}`} */}
              {parsedScore ? `${parsedScore?.ft?.split(':')[0]} : ${parsedScore?.ft?.split(':')[1]}` : 'vs'}
            </Typography>
            <Typography variant="h6" className="score-subtext">
              {currentPeriod ? currentPeriod?.setOrHalf : ''}
              {/* {periods.length > 1 && periods?.[periods.length - 1]} */}
            </Typography>
          </Box>

          <Box className="team-content-box">
            <Box className="team-logo-box">
              <img src={sportInfo?.iconUrl} alt={`${sportInfo?.sportName?.en} logo`} />
            </Box>
            <Typography variant="h6" className="team-name">
              {awayTeamName}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className="sport-card-footer">
        <Box className="odds-btn-wrap">
          <Box className="odds-btn-box">
            {/* {oddsList.map((odds, index) => (
              <BetPlaceButton
                key={index}
                text={odds.text}
                value={odds.value}
              />
            ))} */}
            {/* <Outcome
              key={`${odd.outcomeId}-${odd.providerOutcomeId}-${odd.matchMarketId}-${key}-${index}`}
              outcome={odd}
              is2Column={false}
              index={index}
              i18n={i18n}
              match={match}
              market={market}
              teamName={teamName}
              // outcomeSpecifier={outcomeSpecifier}
              betStatus={betStatus}
              isLive={isLive}
            /> */}
            {/* {console.log('market',market)} */}
            {/* {market && market.status === 'active' && outcomes?.length ? (
            outcomes.map((odd, index) => (
              <Outcome
                key={`${odd.outcomeId}-${odd.providerOutcomeId}-${odd.matchMarketId}-${key}-${index}`}
                outcome={odd}
                is2Column={false}
                index={index}
                i18n={i18n}
                match={matchDetails}
                market={market}
                teamName={teams}
                // outcomeSpecifier={outcomeSpecifier}
                betStatus={betStatus}
                isLive={isLive}
              />
            ))
          ) : (
            <CustomButton fullWidth buttonType="quaternary" className="locked-market-btn odds-btn" disabled>
              <LockIcon />
            </CustomButton>
          )} */}

            <Markets
              match={matchDetails}
              market={matchDetails?.matchMarkets?.[0] || matchDetails?.matchMarkets}
              betStatus={betStatus}
              isLive={isLive}
              teamName={teams}
              providerMatchId={providerMatchId}
              isHome
            />
          </Box>

          <Box className="odds-markets-count-box">
            {/* <CustomButton buttonType="secondary">
              {marketsLength === 0 ? marketsLength : `+${marketsLength}`}
            </CustomButton> */}
            <CustomButton
              buttonType="secondary"
              onClick={(e) => {
                e.stopPropagation();
                navigateToPage(
                  '/sportsbook/event',
                  {
                    matchId,
                    // sportId,
                    isLive,
                    providerMatchId,
                  },
                  navigate
                );
              }}
              className="markets-count-btn"
            >
              {marketsLength === 0 ? marketsLength : `+${marketsLength}`}
            </CustomButton>
          </Box>
        </Box>
      </Box>
    </SportCardWrapper>
  );
};

// ✅ New BetPlaceButton Component to Handle Individual Button Click State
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

export default CustomSportCard;
