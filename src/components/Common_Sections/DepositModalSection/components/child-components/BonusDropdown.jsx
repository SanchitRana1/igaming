import React, { useState, useEffect, useRef } from 'react';
import { Box, MenuItem, TextField } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CustomMenu from '../../../../Common_UI/CustomMenu/CustomMenu';
import CaretDownIcon from '../../../../../assets/icons/Caret-Down';
import CaretUpIcon from '../../../../../assets/icons/Caret-Up';
import CurrencyDropdownWrapper from './style';

const BonusDropdown = ({
  buttonType = 'default',
  btnText = 'Select Bonus',
  startIcon,
  // menuItems = [],
  // onSelect = () => {},
  showSelectedText = true,
  defaultSelected = null,
  onBlur = () => {},
  onApplyBonus = () => {},
  isNewUser = false,
  showPromocode = true,
  claimingWelcomeBonus = false,
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedItem, setSelectedItem] = useState(defaultSelected);
  const open = Boolean(anchorEl);
  const [selectedBonus, setSelectedBonus] = useState(null);
  const [code, setCode] = useState('');
  const autoCalledRef = useRef(false);
  const { t } = useTranslation();
  useEffect(() => {
    if (defaultSelected) {
      setSelectedItem(defaultSelected);
    }
  }, [defaultSelected, isNewUser]);

  // If user is NOT new, auto-select No Bonus and trigger parent API once
  useEffect(() => {
    if (!isNewUser && !autoCalledRef.current) {
      autoCalledRef.current = true;
      setSelectedBonus('noBonus');
      setSelectedItem({ label: 'No Bonus', value: 'noBonus' });
      setCode('');
      if (onApplyBonus) onApplyBonus('noBonus', '');
    }
    if (claimingWelcomeBonus && isNewUser && !autoCalledRef.current) {
      autoCalledRef.current = true;
      setSelectedBonus('welcome');
      setSelectedItem({ label: t('welcomeBonus'), value: 'welcome' });
      if (onApplyBonus) onApplyBonus('welcome', '');
    }
  }, [isNewUser, onApplyBonus]);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // const handleItemClick = (item) => {
  //   setSelectedItem(item);
  //   onSelect(item);
  //   handleClose();
  // };

  return (
    <CurrencyDropdownWrapper className="currency-dropdown-wrapper">
      <CustomButton
        buttonType={buttonType}
        onClick={handleOpen}
        onBlur={onBlur}
        startIcon={startIcon}
        endIcon={open ? <CaretUpIcon className="dropdown-icon" /> : <CaretDownIcon className="dropdown-icon" />}
        disableRipple
        className={`dropdown-btn ${open ? 'active' : ''} `}
      >
        <Box className="btn-inner-box">
          {selectedItem?.icon && <img src={selectedItem?.icon} alt={selectedItem?.label || ''} />}
          {showSelectedText ? selectedItem?.label || btnText : btnText}
        </Box>
      </CustomButton>

      <CustomMenu
        id="bonus-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'common-menu-button',
        }}
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
        classCustomMenu="bonus-dropdown-menu"
      >
        {/* {menuItems.map((item, index) => (
          <MenuItem
            key={index}
            onClick={() => handleItemClick(item)}
            className={selectedItem?.value === item.value ? 'active' : ''}
          >
            <>
              {item?.icon && <img src={item?.icon} alt={item?.label || ''} />}
              {item.label}
            </>
          </MenuItem>
        ))} */}
        {isNewUser && (
          <>
            <MenuItem
              onClick={() => {
                setSelectedBonus('welcome');
                setSelectedItem({ label: t('welcomeBonus'), value: 'welcome' });
                handleClose();
                if (onApplyBonus) onApplyBonus('welcome', '');
              }}
              className={selectedBonus === 'welcome' ? 'active' : ''}
            >
              {t('welcomeBonus')}
            </MenuItem>
            {showPromocode && (
              <MenuItem
                onClick={() => {
                  setSelectedBonus('promocode');
                  setSelectedItem({ label: t('promoCode'), value: 'promocode' });
                  handleClose();
                  if (!isNewUser && onApplyBonus) onApplyBonus('affiliate', '');
                }}
                className={selectedBonus === 'promocode' ? 'active' : ''}
              >
                {t('promoCode')}
              </MenuItem>
            )}
          </>
        )}
        <MenuItem
          onClick={() => {
            // mark no bonus and inform parent via onApplyBonus
            setSelectedBonus('noBonus');
            setSelectedItem({ label: 'No Bonus', value: 'noBonus' });
            setCode('');
            if (onApplyBonus) onApplyBonus('noBonus', '');
            handleClose();
          }}
        >
          No Bonus
        </MenuItem>
      </CustomMenu>
      {selectedBonus === 'promocode' && showPromocode && (
        <Box sx={{ mt: 1, display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            fullWidth
            size="small"
            label="Enter Promocode"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
            }}
          />
          <CustomButton
            buttonType="primary"
            onClick={() => {
              if (onApplyBonus) onApplyBonus('affiliate', code);
            }}
            disabled={!code || !code.trim()}
          >
            {t('apply')}
          </CustomButton>
        </Box>
      )}
    </CurrencyDropdownWrapper>
  );
};

export default BonusDropdown;
