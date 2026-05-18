import React, { useState } from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import { useTranslation } from 'react-i18next';
import { Typography, useMediaQuery } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
// import { updateLanguageThunk } from 'redux-thunk/thunk/user.thunk';
import { getAuthToken } from '../../../helpers/cookie.helpers';
import { languageOptions } from './constant';
import LanguageSelectorContainer from './Language.style';
import { setSelectedLanguageIndex, handleLanguageChange } from '../../../redux-saga/user/user.redux';

export default function LanguageSelector() {
  const [anchorEl, setAnchorEl] = useState(null);
  const { i18n } = useTranslation();
  const isMobile = useMediaQuery('(max-width:359px)');
  const { selectedLanguageIndex } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const token = !!getAuthToken();
  const open = Boolean(anchorEl);

  const handleClickListItem = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuItemClick = (_, index) => {
    dispatch(setSelectedLanguageIndex(index));
    setAnchorEl(null);
    localStorage.setItem('selectedLanguageIndex', JSON.stringify(index));
    if (token) {
      //   const payload = {
      //     locale: languageOptions?.[index]?.name?.toLowerCase(),
      //   };
      if (window.bt) {
        window.bt.kill();
      }
      //   dispatch(updateLanguageThunk(payload));
    } else {
      dispatch(handleLanguageChange(languageOptions?.[index]?.name?.toLowerCase()));
      i18n.changeLanguage(languageOptions?.[index]?.name?.toLowerCase());
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <LanguageSelectorContainer>
      <List component="nav" aria-label="Device settings" sx={{ bgcolor: 'background.paper' }}>
        <ListItemButton
          id="lock-button"
          aria-haspopup="listbox"
          aria-controls="lock-menu"
          aria-label="locked"
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClickListItem}
        >
          <ListItemText
            className="selected-dropdown"
            secondary={
              isMobile ? (
                <Typography sx={{ fontWeight: 400, paddingLeft: '6px !important' }}>
                  {languageOptions?.[selectedLanguageIndex]?.name}
                </Typography>
              ) : (
                <Typography sx={{ fontWeight: 400 }}>
                  <img
                    src={languageOptions?.[selectedLanguageIndex]?.icon}
                    alt={languageOptions?.[selectedLanguageIndex]?.name || 'Language Icon'}
                  />
                  &nbsp; {languageOptions?.[selectedLanguageIndex]?.name}
                </Typography>
              )
            }
          />
          <ArrowDropDownIcon className="dropDown-Icon" />
        </ListItemButton>
      </List>
      <Menu
        id="lock-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuPaperProps={{
          'aria-labelledby': 'lock-button',
          role: 'listbox',
          className: 'demoAbc',
        }}
      >
        {languageOptions?.map((languageOption, index) => (
          <MenuItem
            key={languageOption.name}
            style={{ width: '113px' }}
            selected={index === selectedLanguageIndex}
            onClick={(event) => handleMenuItemClick(event, index)}
          >
            <Typography sx={{ fontWeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={languageOption?.icon} alt={languageOption?.name || 'Language Icon'} />
              &nbsp; {languageOption.name}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </LanguageSelectorContainer>
  );
}
