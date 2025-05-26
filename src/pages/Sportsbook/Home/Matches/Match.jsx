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
    <Box className="btn-box" display="flex" gap={2} m={1}>
      <CustomButton buttonType="tertiary" onClick={handleLoadMoreClick}>
        Load More
      </CustomButton>
    </Box>
  </>
);
export default Match;
