import React from 'react'
import { Box, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import MobileBottomNavbarWrapper from './style';
import mobileNavbarTextContent from './constant';

const MobileBottomNavbar = () => {
  console.log();

  return (
    <MobileBottomNavbarWrapper className="mobile-bottom-navbar-wrapper">
      <Box className="mobile-bottom-navbar-section">
        <Box className="mobile-bottom-navbar-wrap">
          {mobileNavbarTextContent.map((item, index) => (
            <NavLink key={index} to={item.href} className="mobile-nav-link">
              <Box component="span" className="icon-box">
                {item.linkIcon}
              </Box>
              <Typography component="span" className="text">
                {item.linkText}
              </Typography>
            </NavLink>
          ))}
        </Box>
      </Box>
    </MobileBottomNavbarWrapper>
  )
}

export default MobileBottomNavbar