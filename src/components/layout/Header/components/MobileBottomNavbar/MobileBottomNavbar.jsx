import React, {
  // useState,
  useRef,
  useEffect,
} from 'react';
import { useSelector } from 'react-redux';
import {
  Badge,
  Box,
  Typography,
  //  Tooltip
} from '@mui/material';
import { NavLink } from 'react-router-dom';
import MenuRightIcon from '@assets/icons/Menu-Right';
import MenuLeftIcon from '@assets/icons/Menu-Left';
import CasinoIcon from '@assets/icons/Casino';
import BetIcon from '@assets/icons/Bet';
import SportsIcon from '@assets/icons/Sports';
// import WalletIcon from '@assets/icons/Wallet';
import MobileBottomNavbarWrapper from './style';
import TrophyIcon from '../../../../../assets/icons/Trophy';

const MobileBottomNavbar = ({
  handleClickSideNavbarOpen,
  isSideNavbarOpen,
  // onWalletClick,
  onBetSlipToggle,
}) => {
  console.log();

  const { bets } = useSelector((state) => state.sportsbook.betslip);
  // const environment = process.env.NODE_ENV;
  // const [comingSoonOpen, setComingSoonOpen] = useState(false);
  const timerRef = useRef(null);

  // const handleSportsClick = (e) => {
  //   if (environment === 'development') {
  //     e.preventDefault();
  //     e.stopPropagation();
  //     setComingSoonOpen(true);
  //     if (timerRef.current) clearTimeout(timerRef.current);
  //     timerRef.current = setTimeout(() => setComingSoonOpen(false), 2000);
  //   }
  // };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <MobileBottomNavbarWrapper className="mobile-bottom-navbar-wrapper">
      <Box className="mobile-bottom-navbar-section">
        <Box className="mobile-bottom-navbar-wrap">
          <Box className="mobile-nav-link" onClick={handleClickSideNavbarOpen}>
            <Box component="span" className="icon-box">
              {isSideNavbarOpen ? <MenuLeftIcon /> : <MenuRightIcon />}
            </Box>
            <Typography component="span" className="text">
              {isSideNavbarOpen ? 'Close' : 'Menu'}
            </Typography>
          </Box>

          <NavLink to="/casino" className="mobile-nav-link">
            <Box component="span" className="icon-box">
              <CasinoIcon />
            </Box>
            <Typography component="span" className="text">
              Casino
            </Typography>
          </NavLink>

          {/* <Box className="mobile-nav-link" onClick={onBetSlipToggle}>
            <Box component="span" className="icon-box">
              <BetIcon />
            </Box>
            <Typography component="span" className="text">
              Bets
            </Typography>
          </Box> */}

          {/* <NavLink to="/rewards" className="mobile-nav-link"> */}
          <NavLink to="/rewards" className="mobile-nav-link highlighted-link">
            <Box component="span" className="icon-box">
              <TrophyIcon />
            </Box>
            <Typography component="span" className="text">
              Rewards
            </Typography>
          </NavLink>

          {
            // environment === 'production' ? (
            //   <Tooltip
            //     title="Coming Soon"
            //     placement="top"
            //     arrow
            //     open={comingSoonOpen}
            //     onClose={() => setComingSoonOpen(false)}
            //     disableHoverListener
            //     disableFocusListener
            //     disableTouchListener
            //     PopperProps={{
            //       disablePortal: true,
            //     }}
            //   >
            //     <Box
            //       component="span"
            //       className="mobile-nav-link"
            //       onClick={handleSportsClick}
            //       onTouchEnd={handleSportsClick}
            //       style={{ cursor: 'pointer' }}
            //     >
            //       <Box component="span" className="icon-box">
            //         <SportsIcon />
            //       </Box>
            //       <Typography component="span" className="text">
            //         Sports
            //       </Typography>
            //     </Box>
            //   </Tooltip>
            // ) :
            <NavLink to="/sportsbook" className="mobile-nav-link">
              <Box component="span" className="icon-box">
                <SportsIcon />
              </Box>
              <Typography component="span" className="text">
                Sports
              </Typography>
            </NavLink>
          }

          {/* <Box className="mobile-nav-link" onClick={onWalletClick}>
            <Box component="span" className="icon-box">
              <WalletIcon />
            </Box>
            <Typography component="span" className="text">
              Wallet
            </Typography>
          </Box> */}

          <Box className="mobile-nav-link" onClick={onBetSlipToggle}>
            <Badge
              badgeContent={bets?.length || 0}
              overlap="circular"
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              sx={{
                '& .MuiBadge-badge': {
                  backgroundColor: 'rgb(50, 92, 232)',
                  fontSize: '0.7rem',
                  // fontWeight: 800,
                  minHeight: 17,
                  minWidth: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              }}
            >
              <Box component="span" className="icon-box">
                <BetIcon />
              </Box>
            </Badge>
            <Typography component="span" className="text">
              Bets
            </Typography>
          </Box>
        </Box>
      </Box>
    </MobileBottomNavbarWrapper>
  );
};

export default MobileBottomNavbar;
