/* eslint-disable array-bracket-spacing */
import React, { useEffect, useRef, useState } from 'react';
import { Box, InputAdornment, TextField } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { SearchFieldWrapper } from './style';
import { SearchIcon } from '../../../../assets/icons';
import { resetSearch, searchStart, setSearchFieldText } from '../../../../redux-saga/globalSearch/globalSearch.redux';

let debounce;
const SearchField = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const showSearch = location.pathname.startsWith('/casino') || location.pathname.startsWith('/search');
  const [searchTxt, setSearchText] = useState('');
  const prevValues = useRef(null);
  const isFirst = useRef(true);
  const { searchFieldText } = useSelector((state) => state.globalSearch);

  const isExactPath = location.pathname === '/' || location.pathname === '/casino' || location.pathname === '/search';

  useEffect(() => {
    if (!isFirst.current && searchTxt !== prevValues.current) {
      debounce = setTimeout(() => {
        dispatch(resetSearch());
        dispatch(searchStart({ search: searchTxt }));
        dispatch(setSearchFieldText(searchTxt));
      }, 700);
      prevValues.current = searchTxt;
    }
    isFirst.current = false;
    if (!searchTxt?.length && location.pathname.startsWith('/search')) {
      dispatch(setSearchFieldText(''));
      navigate(-1);
    }
    return () => clearTimeout(debounce);
  }, [searchTxt, dispatch, navigate, location]);

  useEffect(() => {
    if (!isExactPath && !searchFieldText?.length) {
      setSearchText('');
    }
  }, [searchFieldText, isExactPath, dispatch]);

  return (
    <SearchFieldWrapper>
      {showSearch ? (
        <Box className="search-field-box">
          <TextField
            name="sch"
            fullWidth
            type="text"
            autoComplete="sch"
            placeholder="Search anything"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            value={searchTxt}
            onChange={(e) => setSearchText(e?.target?.value)}
          />
        </Box>
      ) : (
        ''
      )}
    </SearchFieldWrapper>
  );
};

export default SearchField;
