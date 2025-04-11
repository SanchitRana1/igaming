import { Box, TextField, debounce } from '@mui/material';
import React, { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
// import { SearchIcon } from '../../../assets/icons';
import {
  getSearchedLiveMatchesStart,
  getSearchedMatchesStart,
  resetSearchedMatches,
} from '../../../../redux-saga/sportsbook/matches/matches.redux';

const SearchField = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const searchRef = useRef();

  const handleClick = () => {
    if (pathname === '/sportsbook/search') return;
    navigate('/sportsbook/search');
  };

  const fetchData = (value) => {
    if (value) {
      dispatch(
        getSearchedMatchesStart({
          isLive: false,
          search: value,
          limit: 12,
          pageNo: 1,
        })
      );
      dispatch(
        getSearchedLiveMatchesStart({
          isLive: true,
          search: value,
          limit: 12,
          pageNo: 1,
        })
      );
    } else {
      dispatch(resetSearchedMatches());
    }
  };
  useEffect(() => {
    if (pathname !== '/sportsbook/search') {
      searchRef.current.value = '';
    }
    // eslint-disable-next-line no-debugger
    fetchData('k');
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleSearchChange = useCallback(
    debounce((e) => {
      fetchData(e.target.value);
    }, 500),
    []
  );

  return (
    <Box className={`search-field-box ${pathname === '/sportsbook/search' ? 'selected' : ''}`}>
      <TextField
        inputRef={searchRef}
        name="sch"
        fullWidth
        type="text"
        autoComplete="sch"
        onClick={handleClick}
        onChange={handleSearchChange}
        placeholder="Search"
        // InputProps={{
        //   startAdornment: (
        //     <InputAdornment position="start">
        //     </InputAdornment>
        //   ),
        // }}
      />
    </Box>
  );
};

export default SearchField;
