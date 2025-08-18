import React from 'react';
import { Box } from '@mui/material';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import MatchContent from './MatchContent';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Match = ({
  matchArray,
  handleLoadMoreClick,
  filterType = '',
  sportName = '',
  loadMoreButtonDisabled = false,
  loadMoreButtonLoading = false,
}) => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>
    {matchArray?.map((match) => (
      <MatchContent match={match} filterType={filterType} sportName={sportName} />
    ))}
    {!loadMoreButtonDisabled && (
      <Box className="load-more-btn-box">
        <CustomButton buttonType="quaternary" onClick={handleLoadMoreClick}>
          {loadMoreButtonLoading ? <ThreeDotLoader /> : 'Load More'}
        </CustomButton>
      </Box>
    )}
  </>
);
export default Match;
