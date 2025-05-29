import React from 'react';
import { Box } from '@mui/material';
import MatchContent from './MatchContent';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Match = ({ matchArray, handleLoadMoreClick, filterType = '' }) => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>
    {matchArray?.map((match) => (
      <MatchContent match={match} filterType={filterType} />
    ))}
    <Box className="load-more-btn-box" sx={{ padding: '1rem', margin: '0 !important' }}>
      <CustomButton buttonType="tertiary" onClick={handleLoadMoreClick}>
        Load More
      </CustomButton>
    </Box>
  </>
);
export default Match;
