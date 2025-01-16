/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import React, { useEffect, useState } from 'react';
import { Box, Button, Menu, Tab, Tabs, Typography, useMediaQuery } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { CaretDownIcon } from '../../../../assets/icons';
import AllBetsSection from './AllBets';
import { getAuthToken } from '../../../../utils/tokenOps';
import { getAllCasinoBetsStart } from '../../../../redux-saga/casino/casinoBets/casinoBets.redux';
import MyBetsSection from './MyBets';
import HighRollerBetsSection from './HighRollerBets';
import LuckyBetsSection from './LuckyBets';

const CustomTabPanel = (props) => {
  const { children, value, index } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
};

const LiveCasinoBets = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  const isUserLoggedIn = getAuthToken() && userData;
  const buttons = isUserLoggedIn
    ? ['All Bets', 'High Rollers', 'Lucky Bets', 'My Bets']
    : ['All Bets', 'High Rollers', 'Lucky Bets'];
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('ml'));

  const [value, setValue] = React.useState(0);

  const [anchorEl, setAnchorEl] = useState(null);
  const [open, setOpen] = useState(false);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setOpen(false);
  };

  useEffect(() => {
    switch (value) {
      case 0: {
        dispatch(getAllCasinoBetsStart());
        break;
      }
      case 1: {
        dispatch(getAllCasinoBetsStart({ isPage: 'highroller' }));
        break;
      }
      case 2: {
        dispatch(getAllCasinoBetsStart({ isPage: 'luckybet' }));
        break;
      }
      case 3: {
        dispatch(getAllCasinoBetsStart({ isPage: 'mybet' }));
        break;
      }
      default: {
        dispatch(getAllCasinoBetsStart());
        break;
      }
    }
  }, [value, dispatch, userData]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    handleClose(); // Close the menu when a tab is selected
  };

  return (
    <Box className="home-bets-wrap">
      <Box className="tabs-heading">
        <Typography variant="h6" className="title-text">
          Bets
        </Typography>

        {isDesktop ? (
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            aria-label="scrollable force tabs example"
          >
            <Tab label="All Bets" />
            <Tab label="High Rollers" />
            <Tab label="Lucky Bets" />
            {isUserLoggedIn ? <Tab label="My Bets" /> : ''}
          </Tabs>
        ) : (
          <>
            <Button
              endIcon={<CaretDownIcon />}
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick}
              className="tabs-menu-btn"
            >
              {buttons[value]}
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              <Tabs value={value} onChange={handleChange} orientation="vertical" className="tabs-menu">
                <Tab label="All Bets" onClick={handleClose} />
                <Tab label="High Rollers" onClick={handleClose} />
                <Tab label="Lucky Bets" onClick={handleClose} />
                {isUserLoggedIn ? <Tab label="My Bets" onClick={handleClose} /> : ''}
              </Tabs>
            </Menu>
          </>
        )}
      </Box>

      <Box>
        <CustomTabPanel value={value} index={0}>
          <AllBetsSection />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <HighRollerBetsSection />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <LuckyBetsSection />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <MyBetsSection />
        </CustomTabPanel>
      </Box>
    </Box>
  );
};

export default LiveCasinoBets;
