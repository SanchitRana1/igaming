import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import ChallengeCardWrapper from './style';

const ChallengeCard = ({ challengeCardData, onClick, completed }) => {
  // 🔒 Guard: prevents destructuring undefined
  if (!challengeCardData) return null;

  const { gameImage, description, reward, creator, completedBy } = challengeCardData;

  return (
    <ChallengeCardWrapper className="challenge-card-wrapper">
      {gameImage && (
        <Box className="game-img-wrap">
          <Box className="game-img-box">
            <img src={gameImage} alt="Game thumbnail" />
          </Box>
        </Box>
      )}

      <Box className="card-body">
        {description && (
          <Typography variant="body1" className="para-text">
            {description}
          </Typography>
        )}

        {/* Reward */}
        {reward.value && (
          <Box className="text-img-box">
            <Box className="img-box">
              <img src={reward.icon} alt="Reward icon" />
            </Box>

            <Box className="text-box">
              <Typography component="span" className="label-text">
                Reward
              </Typography>
              <Typography component="span" className="value-text">
                {reward.value}
              </Typography>
            </Box>
          </Box>
        )}

        {/* Creator */}
        {creator && (
          <Box className="text-img-box">
            <Box className="img-box">
              <img src={creator.icon} alt="Creator icon" />
            </Box>

            <Box className="text-box">
              <Typography component="span" className="label-text">
                Creator
              </Typography>
              <Typography component="span" className="value-text">
                Betski
              </Typography>
            </Box>
          </Box>
        )}

        {/* Completed By */}
        {completed && completedBy && completedBy.name && (
          <Button type="button" className="challenge-btn" onClick={() => onClick(challengeCardData)}>
            <Typography component="span">Completed by</Typography>

            <Box className="btn-inner-box">
              <Box className="icon-box">
                <img src={completedBy.icon} alt="Completed by icon" />
              </Box>
              <Typography component="span" className="btn-inner-text">
                {completedBy.name}
              </Typography>
            </Box>
          </Button>
        )}
      </Box>
    </ChallengeCardWrapper>
  );
};

ChallengeCard.propTypes = {
  challengeCardData: PropTypes.shape({
    gameImage: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,

    reward: PropTypes.shape({
      icon: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }).isRequired,

    creator: PropTypes.shape({
      icon: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,

    completedBy: PropTypes.shape({
      icon: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
  }),

  onClick: PropTypes.func,
};

ChallengeCard.defaultProps = {
  challengeCardData: null,
  onClick: () => {},
};

export default ChallengeCard;
