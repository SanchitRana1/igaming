import React from 'react';
import { Box } from '@mui/material';
import ChallengeCard from './ChallengeCard/ChallengeCard';
import challengeCardData from '../constant';

const LiveTabContent = () => {
  const handleChallengeClick = (data) => {
    console.log('Challenge clicked:', data);
  };

  if (!Array.isArray(challengeCardData)) return null;

  return (
    <Box className="challenges-grid-box">
      {challengeCardData.map((item, index) => (
        <ChallengeCard key={index} challengeCardData={item} onClick={handleChallengeClick} />
      ))}
    </Box>
  );
};

export default LiveTabContent;
