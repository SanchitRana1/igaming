import React, { useState } from 'react';
import { Box, Button, Menu, SvgIcon, Tab, Tabs, Typography, useMediaQuery } from '@mui/material';
import { CaretDownIcon, HomeIcon } from '../../../assets/icons';
import { ProfileWrapper } from '../style';
import PasswordReset from './PasswordReset';
import MultiFactorAuth from './MultiFactorAuth';
import Preferences from './Preferences';

const TabPanel = (props) => {
  const { children, value, index } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${ index }`}
      aria-labelledby={`vertical-tab-${ index }`}
    >
      {value === index && <Box>{children}</Box>}
    </Box>
  );
};

const Settings = () => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('ml'));

  const [ value, setValue ] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [ anchorEl, setAnchorEl ] = useState(null);
  const [ open, setOpen ] = useState(false);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setOpen(false);
  };

  return (
    <ProfileWrapper>
      <Box className="content-wrapper">
        {isDesktop ? (
          <Tabs
            orientation="vertical"
            variant="scrollable"
            value={value}
            onChange={handleChange}
            aria-label="Vertical tabs example"
          >
            <Tab icon={<HomeIcon />} iconPosition="start" label="Password Reset" />
            <Tab icon={<HomeIcon />} iconPosition="start" label="Multi Factor Auth" />
            <Tab icon={<HomeIcon />} iconPosition="start" label="Preferences" />
          </Tabs>
        ) : (
          <>
            <Box display="flex">
              <Button
                endIcon={<CaretDownIcon />}
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                className="tabs-menu-btn"
              >
                {
                  [
                    <Box>
                      <SvgIcon>
                        <HomeIcon />
                      </SvgIcon>
                      <Typography>Password Reset</Typography>
                    </Box>,
                    <Box>
                      <SvgIcon>
                        <HomeIcon />
                      </SvgIcon>
                      <Typography>Multi Factor Auth</Typography>
                    </Box>,
                    <Box>
                      <SvgIcon>
                        <HomeIcon />
                      </SvgIcon>
                      <Typography>Preferences</Typography>
                    </Box>,
                  ][ value ]
                }
              </Button>
            </Box>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
            >
              <Tabs orientation="vertical" value={value} onChange={handleChange} className="profile-tabs-menu">
                <Tab icon={<HomeIcon />} iconPosition="start" label="Password Reset" onClick={handleClose} />
                <Tab icon={<HomeIcon />} iconPosition="start" label="Multi Factor Auth" onClick={handleClose} />
                <Tab icon={<HomeIcon />} iconPosition="start" label="Preferences" />
              </Tabs>
            </Menu>
          </>
        )}

        <Box className="tab-panel-wrap">
          <TabPanel value={value} index={0}>
            <Box className="tab-panel-box">
              <PasswordReset />
            </Box>
          </TabPanel>
          <TabPanel value={value} index={1}>
            <Box className="tab-panel-box">
              <MultiFactorAuth />
            </Box>
          </TabPanel>
          <TabPanel value={value} index={2}>
            <Box className="tab-panel-box">
              <Preferences />
            </Box>
          </TabPanel>
        </Box>
      </Box>
    </ProfileWrapper>
  );
};

export default Settings;
