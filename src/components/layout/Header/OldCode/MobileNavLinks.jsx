import { Box, Tab, Tabs } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const MobileNavLinks = () => {
  const { pathname } = useLocation();
  const isSportsBookRoute = pathname.includes('sportsbook');
  const isCasinoRoute = pathname.includes('casino') || pathname.includes('game');
  const [ value, setValue ] = useState(isSportsBookRoute ? 1 : 0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    setValue(isSportsBookRoute ? 1 : 0);
  }, [ isSportsBookRoute ]);

  return !isSportsBookRoute && !isCasinoRoute ? null : (
    <Box className="mobile-nav-link-box">
      <Tabs value={value} onChange={handleChange} role="navigation" variant="fullWidth">
        <Tab
          component={Link}
          label="Casino"
          to="/casino"
          className={`nav-link-item ${ isCasinoRoute ? 'active' : '' }`}
        />
        <Tab
          component={Link}
          label="Sports"
          to="/sportsbook"
          className={`nav-link-item ${ isSportsBookRoute ? 'active' : '' }`}
        />
      </Tabs>
    </Box>
  );
};

export default MobileNavLinks;
