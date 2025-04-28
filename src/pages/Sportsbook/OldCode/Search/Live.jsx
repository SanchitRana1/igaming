import { Box, Button, CircularProgress, Typography } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Match from '../../Home/Matches/Match';
import { getSearchedLiveMatchesStart } from '../../../../redux-saga/sportsbook/matches/matches.redux';

const Live = () => {
  const dispatch = useDispatch();
  const searchedLiveMatches = useSelector((state) => state.sportsbook.matches.searchedLiveMatches);
  const searchLiveLoading = useSelector((state) => state.sportsbook.matches.searchLiveLoading);
  const loadMoreSearchLiveMatchesLoading = useSelector(
    (state) => state.sportsbook.matches.loadMoreSearchLiveMatchesLoading
  );
  const pageNo = useRef(1);
  const moreDataAvailable = searchedLiveMatches.length ? searchedLiveMatches.length % 12 === 0 : false;

  useEffect(() => {
    pageNo.current = 1;
  }, [searchLiveLoading]);

  const handleLoadMoreButton = () => {
    pageNo.current += 1;
    dispatch(
      getSearchedLiveMatchesStart({
        isLive: true,
        limit: 12,
        pageNo: pageNo.current,
        loadMoreData: true,
      })
    );
  };

  return (
    <Box className="match-wrapper">
      <Typography variant="h5">Live</Typography>
      {searchLiveLoading ? (
        <Box textAlign="center" marginTop="1rem">
          <CircularProgress />
        </Box>
      ) : searchedLiveMatches.length ? (
        <>
          {searchedLiveMatches.map((match) => (
            <Match match={match} />
          ))}
        </>
      ) : (
        <Typography variant="p" className="not-found">
          Matches not Found
        </Typography>
      )}

      {moreDataAvailable ? (
        <Button disabled={loadMoreSearchLiveMatchesLoading} onClick={handleLoadMoreButton} className="load-more-btn">
          {loadMoreSearchLiveMatchesLoading ? <CircularProgress /> : 'Load More'}
        </Button>
      ) : null}
    </Box>
  );
};

export default Live;
