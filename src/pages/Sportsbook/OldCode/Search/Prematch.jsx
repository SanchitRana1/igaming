import { Box, Button, CircularProgress, Grid, Typography } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Match from '../Home/Matches/Match';
import { getSearchedMatchesStart } from '../../../../redux-saga/sportsbook/matches/matches.redux';

const Prematch = () => {
  const dispatch = useDispatch();
  const searchedMatches = useSelector((state) => state.sportsbook.matches.searchedMatches);
  const searchLoading = useSelector((state) => state.sportsbook.matches.searchLoading);
  const loadMoreSearchMatchesLoading = useSelector((state) => state.sportsbook.matches.loadMoreSearchMatchesLoading);
  const pageNo = useRef(1);
  const moreDataAvailable = searchedMatches.length ? searchedMatches.length % 12 === 0 : false;

  useEffect(() => {
    pageNo.current = 1;
  }, [searchLoading]);

  const handleLoadMoreButton = () => {
    pageNo.current += 1;
    dispatch(
      getSearchedMatchesStart({
        isLive: false,
        limit: 12,
        pageNo: pageNo.current,
        loadMoreData: true,
      })
    );
  };

  return (
    <Box className="match-wrapper">
      <Typography variant="h5">Prematch</Typography>
      {searchLoading ? (
        <Box textAlign="center" marginTop="1rem">
          <CircularProgress />
        </Box>
      ) : searchedMatches.length ? (
        <Grid container>
          {searchedMatches.map((match) => (
            <Grid key={match?.matchId} lg={3} sm={12} md={4} padding={0.3} width="100%" item>
              <Match match={match} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography variant="p" className="not-found">
          Matches not Found
        </Typography>
      )}
      {moreDataAvailable ? (
        <Button disabled={loadMoreSearchMatchesLoading} onClick={handleLoadMoreButton} className="load-more-btn">
          {loadMoreSearchMatchesLoading ? <CircularProgress /> : 'Load More'}
        </Button>
      ) : null}
    </Box>
  );
};

export default Prematch;
