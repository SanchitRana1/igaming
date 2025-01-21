import { Box } from '@mui/material';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavLinks = () => {
  const { pathname } = useLocation();
  const isCasinoRoute = pathname.includes('casino') || pathname.includes('game');
  const isSportsBookRoute = pathname.includes('sportsbook');

  return (
    <Box className="nav-link-box">
      <Link to="/casino" className={`nav-link-item ${ isCasinoRoute ? 'active' : '' }`}>
        Casino
      </Link>
      <Link to="/sportsbook" className={`nav-link-item ${ isSportsBookRoute ? 'active' : '' }`}>
        Sports
      </Link>
    </Box>
  );
};

export default NavLinks;
