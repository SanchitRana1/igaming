import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../CustomButton/CustomButton';
import DotIcon from '../../../assets/icons/Dot';
import SportCardWrapper from './style';

const CustomSportCard = ({
  sportName,
  teamNameA,
  teamImgA,
  teamNameB,
  teamImgB,
  scoreText,
  scoreSubtext,
  oddsList = [],
  oddsMarketsCount = 0,
}) => {
  console.log();

  return (
    <SportCardWrapper className="sport-card">
      <Box className="sport-card-header">
        <Typography variant="h6" className="sport-name">{sportName}</Typography>
        <Typography component="span" className="live-label">
          <DotIcon />
          Live
        </Typography>
      </Box>
      
      <Box className="sport-card-body">
        <Box className="sport-details-box">
          <Box className="team-content-box">
            <Box className="team-logo-box">
              <img src={teamImgA} alt={`${teamNameA} logo`} />
            </Box>
            <Typography variant="h6" className="team-name">{teamNameA}</Typography>
          </Box>
          
          <Box className="score-content-box">
            <Typography variant="h5" className="score-text">{scoreText}</Typography>
            <Typography variant="h6" className="score-subtext">{scoreSubtext}</Typography>
          </Box>

          <Box className="team-content-box">
            <Box className="team-logo-box">
              <img src={teamImgB} alt={`${teamNameA} logo`} />
            </Box>
            <Typography variant="h6" className="team-name">{teamNameB}</Typography>
          </Box>
        </Box>
      </Box>

      <Box className="sport-card-footer">
        <Box className="odds-btn-wrap">
          <Box className="odds-btn-box">
            {oddsList.map((odds, index) => (
              <BetPlaceButton
                key={index}
                text={odds.text}
                value={odds.value}
              />
            ))}
          </Box>

          <Box className="odds-markets-count-box">
            <CustomButton buttonType="secondary">
              {oddsMarketsCount}
            </CustomButton>
          </Box>
        </Box>
      </Box>
    </SportCardWrapper>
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

export default CustomSportCard;
