import React from 'react';
import { Box, InputAdornment } from '@mui/material';
import SearchFieldWrapper from './style';
import CustomTextField from '../CustomTextField/CustomTextField';
import SearchIcon from '../../../assets/icons/Search';

const CustomSearchField = ({ placeholder }) => {
  console.log();

  return (
    <SearchFieldWrapper className="search-field-wrapper">
      <CustomTextField
        inputType="textField"
        placeholder={ placeholder || "Search"}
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
