import React, { useEffect } from 'react';
import { Box, Divider } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import SearchWrapper from './style';
import NoDataFound from '../../../components/common-ui/NoDataFound';
import Prematch from './Prematch';
import Live from './Live';
import { resetSearchedMatches } from '../../../redux-saga/sportsbook/matches/matches.redux';

const Search = () => {
  const searched = useSelector((state) => state.sportsbook.matches.searched);
  const dipatch = useDispatch();

  useEffect(
    () => () => {
      dipatch(resetSearchedMatches());
    },
    [ dipatch ]
  );

  return (
    <SearchWrapper>
      {searched ? (
        <>
          <Prematch />
          <Divider />
          <Live />
        </>
      ) : (
        <Box>
          <NoDataFound msg="Enter team or tournament name to search" />
        </Box>
      )}
    </SearchWrapper>
  );
};

export default Search;
