import React from 'react';
import { Grid, useMediaQuery } from '@mui/material';
import Match from './Match';
import MatchLoaderCard from './MatchLoaderCard';

const Matches = ({ matches = [], loading = false, filterType }) => {
  const isMobile = useMediaQuery('(max-width: 767px)');

  return (
    <>
      {loading
        ? [...Array(isMobile ? 4 : 12).keys()].map(() => (
            // <Grid key={item} lg={3} sm={12} md={4} padding={0.3} width="100%" item>
            <MatchLoaderCard />
            // </Grid>
          ))
        : null}
      {!loading ? (
        matches?.length ? (
          matches.map((match) => (
            // <Grid key={match?.matchId} lg={3} sm={12} md={4} padding={0.3} width="100%" item>
            <Match filterType={filterType} match={match} />
            // </Grid>
          ))
        ) : (
          <Grid lg={12} sm={12} container justifyContent="center">
            {/* <NoDataFound tKey="SBhome.MATCHES_NOT_FOUND" /> */}
          </Grid>
        )
      ) : null}
    </>
  );
};

export default Matches;
