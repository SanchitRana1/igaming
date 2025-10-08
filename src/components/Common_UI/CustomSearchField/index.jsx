import React from 'react';
import { Box, InputAdornment } from '@mui/material';
import { useTranslation } from 'react-i18next';
import SearchFieldWrapper from './style';
import CustomTextField from '../CustomTextField/CustomTextField';
import SearchIcon from '../../../assets/icons/Search';

const CustomSearchField = ({ searchVal, setSearchVal }) => {
  const { t } = useTranslation();
  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchVal(value);
  };

  return (
    <SearchFieldWrapper className="search-field-wrapper">
      <CustomTextField
        inputType="textField"
        placeholder={t('search')}
        value={searchVal}
        classCustomTextField="search-field"
        onChange={handleSearchChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Box className="icon-box">
                <SearchIcon />
              </Box>
            </InputAdornment>
          ),
        }}
      />
    </SearchFieldWrapper>
  );
};

export default CustomSearchField;
