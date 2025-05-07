import React, { useEffect } from 'react';
import { Box, Divider } from '@mui/material';
import { useDispatch } from 'react-redux';
// import SearchWrapper from './style';
// import NoDataFound from '../../../components/common-ui/NoDataFound';
import Prematch from './Prematch';
import Live from './Live';
import {
  getSearchedLiveMatchesStart,
  getSearchedMatchesStart,
  resetSearchedMatches,
} from '../../../../redux-saga/sportsbook/matches/matches.redux';

const Search = () => {
  // const searched = useSelector((state) => state.sportsbook.matches.searched);
  const dipatch = useDispatch();

  const fetchData = (value) => {
    if (value) {
      dipatch(
        getSearchedMatchesStart({
          isLive: false,
          search: value,
          limit: 12,
          pageNo: 1,
        })
      );
      dipatch(
        getSearchedLiveMatchesStart({
          isLive: true,
          search: value,
          limit: 12,
          pageNo: 1,
        })
      );
    } else {
      dipatch(resetSearchedMatches());
    }
  };
  useEffect(() => {
    fetchData('k');
  }, []);
  // useEffect(() => {

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>
      {'k' ? (
        <>
          <Prematch />
          <Divider />
          <Live />
        </>
      ) : (
        <Box>{/* <NoDataFound msg="Enter team or tournament name to search" /> */}</Box>
      )}
    </>
  );
};

export default Search;
