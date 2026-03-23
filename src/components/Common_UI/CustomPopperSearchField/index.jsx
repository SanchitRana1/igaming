import React, { useEffect, useState } from 'react';
import { Box, InputAdornment } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import PopperSearchFieldWrapper from './style';
import CustomTextField from '../CustomTextField/CustomTextField';
import SearchIcon from '../../../assets/icons/Search';

const CustomPopperSearchField = ({ children, searchVal, setSearchVal, showPopper }) => {
  const { t } = useTranslation();
  const [isFocused, setIsFocused] = useState(false);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchVal(value);
  };

  useEffect(() => {
    if (!isFocused) {
      setSearchVal('');
    }
  }, [isFocused]);

  return (
    <PopperSearchFieldWrapper className="popper-search-field-wrapper" onFocusCapture={() => setIsFocused(true)}>
      {isFocused && <Box className="popper-search-backdrop" onClick={() => setIsFocused(false)} />}

      <CustomTextField
        inputType="textField"
        placeholder={t('search')}
        value={searchVal}
        onChange={handleSearchChange}
        classCustomTextField="search-field"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Box className="icon-box">
                <SearchIcon />
              </Box>
            </InputAdornment>
          ),
        }}
        sx={{
          zIndex: isFocused ? 10000 : 'auto',
        }}
      />

      {showPopper && (
        <AnimatePresence>
          {isFocused && (
            <motion.div
              className="popper-search-wrap"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Box className="popper-search-box">{children}</Box>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </PopperSearchFieldWrapper>
  );
};

export default CustomPopperSearchField;
