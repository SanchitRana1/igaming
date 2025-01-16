/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import React, { useState } from 'react';
import { Box, Button, Menu, SvgIcon, Tab, Tabs, Typography, useMediaQuery } from '@mui/material';
import { CaretDownIcon, HomeIcon } from '../../../assets/icons';
import Activity from './Activity';
import { ProfileWrapper } from '../style';
import Bonuses from './Bonuses';
import Deposits from './Deposits';
import Withdrawals from './Withdrawals';

const TabPanel = (props) => {
  const { children, value, index } = props;

  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
    >
      {value === index && <Box>{children}</Box>}
    </Box>
  );
};

const Transactions = () => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('ml'));

  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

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
            <Tab icon={<HomeIcon />} iconPosition="start" label="Withdrawals" />
            <Tab icon={<HomeIcon />} iconPosition="start" label="Deposits" />
            <Tab icon={<HomeIcon />} iconPosition="start" label="Bonuses" />
            <Tab icon={<HomeIcon />} iconPosition="start" label="Activity" />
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
                      <Typography>Withdrawals</Typography>
                    </Box>,
                    <Box>
                      <SvgIcon>
                        <HomeIcon />
                      </SvgIcon>
                      <Typography>Deposits</Typography>
                    </Box>,
                    <Box>
                      <SvgIcon>
                        <HomeIcon />
                      </SvgIcon>
                      <Typography>Bonuses</Typography>
                    </Box>,
                    <Box>
                      <SvgIcon>
                        <HomeIcon />
                      </SvgIcon>
                      <Typography>Activity</Typography>
                    </Box>,
                  ][value]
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
                <Tab icon={<HomeIcon />} iconPosition="start" label="Withdrawals" onClick={handleClose} />
                <Tab icon={<HomeIcon />} iconPosition="start" label="Deposits" onClick={handleClose} />
                <Tab icon={<HomeIcon />} iconPosition="start" label="Bonuses" onClick={handleClose} />
                <Tab icon={<HomeIcon />} iconPosition="start" label="Activity" onClick={handleClose} />
              </Tabs>
            </Menu>
          </>
        )}

        <Box className="tab-panel-wrap">
          <TabPanel value={value} index={0}>
            <Box className="tab-panel-box fullwidth">
              <Withdrawals />
            </Box>
          </TabPanel>
          <TabPanel value={value} index={1}>
            <Box className="tab-panel-box fullwidth">
              <Deposits />
            </Box>
          </TabPanel>
          <TabPanel value={value} index={2}>
            <Box className="tab-panel-box fullwidth">
              <Bonuses />
            </Box>
          </TabPanel>
          <TabPanel value={value} index={3}>
            <Box className="tab-panel-box fullwidth">
              <Activity />
            </Box>
          </TabPanel>
        </Box>
      </Box>
    </ProfileWrapper>
  );
};

export default Transactions;
