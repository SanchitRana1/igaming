import React, { useState, useEffect, forwardRef, useImperativeHandle, useMemo } from 'react';
import { Box, InputAdornment, MenuItem, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CustomMenu from '../../../../Common_UI/CustomMenu/CustomMenu';
import CaretDownIcon from '../../../../../assets/icons/Caret-Down';
import CaretUpIcon from '../../../../../assets/icons/Caret-Up';
// import CustomSearchField from '../../../../Common_UI/CustomSearchField';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import SearchIcon from '../../../../../assets/icons/Search';
import CurrencyDropdownWrapper from './style';

const CurrencyDropdown = forwardRef(
  (
    {
      buttonType = 'default',
      btnText = 'Select Option',
      startIcon,
      menuItems = [],
      onSelect = () => {},
      showSelectedText = true,
      defaultSelected = null,
      showAmount = false,
      // onBlur = () => { },
    },
    ref
  ) => {
    const blockedCurrencyCodes = ['XRP'];
    const isBlockedCurrency = (item) => blockedCurrencyCodes.includes((item?.value || '').toUpperCase());
    const sanitizedMenuItems = useMemo(() => menuItems.filter((item) => !isBlockedCurrency(item)), [menuItems]);
    const { t } = useTranslation();

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedItem, setSelectedItem] = useState(defaultSelected);
    const open = Boolean(anchorEl);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredItems, setFilteredItems] = useState(sanitizedMenuItems);

    useEffect(() => {
      setFilteredItems(sanitizedMenuItems);
    }, [sanitizedMenuItems]);

    useEffect(() => {
      if (defaultSelected && !isBlockedCurrency(defaultSelected)) {
        setSelectedItem(defaultSelected);
      } else if (!defaultSelected && sanitizedMenuItems?.length) {
        setSelectedItem(sanitizedMenuItems[0]);
      }
    }, [defaultSelected, sanitizedMenuItems]);

    // Expose method to parent via ref
    useImperativeHandle(ref, () => ({
      openMenu: (event) => {
        setAnchorEl(event.currentTarget);
      },
      closeMenu: () => {
        setAnchorEl(null);
      },
    }));

    const handleOpen = (event) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setSearchTerm('');
      setAnchorEl(null);
    };

    const handleItemClick = (item) => {
      setSelectedItem(item);
      onSelect(item);
      handleClose();
    };

    const handleSearchChange = (e) => {
      const value = e.target.value;
      setSearchTerm(value);
      if (value) {
        const filtered = sanitizedMenuItems.filter((item) => item.label.toLowerCase().includes(value.toLowerCase()));
        setFilteredItems(filtered);
      } else {
        setFilteredItems(sanitizedMenuItems);
      }
    };

    return (
      <CurrencyDropdownWrapper className="currency-dropdown-wrapper">
        <CustomButton
          buttonType={buttonType}
          onClick={handleOpen}
          // onBlur={onBlur}
          startIcon={startIcon}
          endIcon={open ? <CaretUpIcon className="dropdown-icon" /> : <CaretDownIcon className="dropdown-icon" />}
          disableRipple
          className={`dropdown-btn ${open ? 'active' : ''}`}
        >
          <Box className="btn-inner-box">
            {selectedItem?.icon && <img src={selectedItem?.icon} alt={selectedItem?.label || ''} />}
            {showSelectedText ? selectedItem?.label || btnText : btnText}
          </Box>
        </CustomButton>

        <CustomMenu
          id="currency-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            'aria-labelledby': 'common-menu-button',
            onMouseDown: (e) => e.stopPropagation(),
          }}
          transformOrigin={{ horizontal: 'center', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
          classCustomMenu="currency-dropdown-menu"
        >
          {/* <Box className="search-box">
            <CustomSearchField searchVal={searchVal} setSearchVal={setSearchVal} />
          </Box> */}
          <Box className="currency-search-box">
            <CustomTextField
              inputType="textField"
              placeholder={t('Search')}
              value={searchTerm}
              onChange={handleSearchChange}
              onKeyDown={(e) => e.stopPropagation()}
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
          </Box>

          {/* {menuItems.map((item, index) => ( */}
          {filteredItems?.map((item, index) => (
            <MenuItem
              key={index}
              onClick={() => handleItemClick(item)}
              className={selectedItem?.value === item.value ? 'active' : ''}
            >
              <>
                {item?.icon && <img src={item?.icon} alt={item?.label || ''} />}
                {item.label}
                {showAmount && <Typography ml="auto">{item?.amount}</Typography>}
              </>
            </MenuItem>
          ))}
        </CustomMenu>
      </CurrencyDropdownWrapper>
    );
  }
);

export default CurrencyDropdown;
