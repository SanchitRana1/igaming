import React from 'react';
import ThreeDotLoader from '@component/layout/Loader/ThreeDotLoader';
import { Divider, Typography } from '@mui/material';
import MatchContent from './MatchContent';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';

const Match = ({
  matchArray,
  handleLoadMoreClick,
  filterType = '',
  loadMoreButtonDisabled = false,
  loadMoreButtonLoading = false,
}) => (
  // eslint-disable-next-line react/jsx-no-useless-fragment
  <>
    {matchArray?.map((match) => (
      <MatchContent match={match} filterType={filterType} />
    ))}
    {/* <Box className="load-more-btn-box" > */}
    {!loadMoreButtonDisabled && (
      <>
        <Divider />
        <Typography
          onClick={handleLoadMoreClick}
          mx={1}
          my={0.5}
          sx={{ cursor: 'pointer', display: 'inline-block', fontSize: 14, fontWeight: 600 }}
          component="span"
        >
          {loadMoreButtonLoading ? <ThreeDotLoader /> : 'Load More'}
        </Typography>
      </>
    )}
    {/* </Box> */}
  </>
);
export default Match;
