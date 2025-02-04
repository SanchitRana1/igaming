/* eslint-disable react/jsx-no-useless-fragment */
import React from 'react';
import { useSelector } from 'react-redux';
import { Box } from '@mui/material';
import Matches from '../../Home/Matches';

const FavMatches = () => {
  const favMatches = useSelector((state) => state.sportsbook.favorite.favMatches);
  const matchLoading = useSelector((state) => state.sportsbook.favorite.matchLoading);
  return (
    <>
      {matchLoading ? (
        <Matches loading={matchLoading} />
      ) : (
        <Box width="100%">
          <Matches matches={favMatches} />
        </Box>
      )}
    </>
  );
};

export default FavMatches;
