import { Box, Button, SvgIcon, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
// import { BetslipIcon, FavoritesIcon, HomeIcon, LiveIcon } from '../../../assets/icons';
import { toggleLoginModal } from '../../../redux-saga/UI/UI.redux';
import { resetTournamentMatches } from '../../../redux-saga/sportsbook/matches/matches.redux';
import { resetTournament } from '../../../redux-saga/sportsbook/tournament/tournament.redux';
import { setSelectedSport } from '../../../redux-saga/sportsbook/sport/sport.redux';
import { setLiveMatches } from '../../../redux-saga/sportsbook/setting/setting.redux';
import CustomTooltip from '../../Common_UI/CustomTooltip';

const NavRoutes = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  // const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const dispatch = useDispatch();

  const handleLiveMatchesStatus = ({ liveMatches }) => {
    dispatch(setLiveMatches({ isLiveMatches: liveMatches }));
    dispatch(resetTournamentMatches());
    dispatch(resetTournament());
    dispatch(setSelectedSport({ selectedSport: 0 }));
  };

  useEffect(() => {
    if (location.pathname === '/sportsbook/live') {
      dispatch(setLiveMatches({ isLiveMatches: true }));
    } else {
      handleLiveMatchesStatus({ liveMatches: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAuthBtn = (id) => {
    if (isLoggedIn) {
      navigate(id);
      handleLiveMatchesStatus({ liveMatches: false });
    } else {
      dispatch(toggleLoginModal());
    }
  };

  // const handleSportsbookBtn = (id) => {
  //   navigate(id);
  //   handleLiveMatchesStatus({ liveMatches: id === '/sportsbook/live' });
  // };

  return (
    <>
      {/* <Button
        onClick={() => handleSportsbookBtn('/sportsbook')}
        className={`sportsbook-nav-btn ${location.pathname === '/sportsbook' ? 'active' : ''}`}
      >
        <SvgIcon component="div" className="icon-box">
        </SvgIcon>
        <Typography variant="caption" className="text">
          Sports Home
        </Typography>
      </Button> */}

      <Box component="li" className="list-item">
        <NavLink to="/sportsbook" className="nav-link">
          <CustomTooltip placement="right" title="Sports Home">
            <Box component="span" className="icon-box">
              {/* {link.linkIcon} */}
            </Box>
          </CustomTooltip>
          {/* {isSideNavbarOpen ? ( */}
          <motion.span
            initial="hidden"
            animate="visible"
            exit="hidden"
            // variants={slideVariants}
            className="text"
          >
            Sports Home
          </motion.span>
          {/* ) : null} */}
        </NavLink>

        <Box component="li" className="list-item">
          <NavLink to="/sportsbook/live" className="nav-link">
            <CustomTooltip placement="right" title=" Live Now">
              <Box component="span" className="icon-box">
                {/* {link.linkIcon} */}
              </Box>
            </CustomTooltip>
            {/* {isSideNavbarOpen ? ( */}
            <motion.span
              initial="hidden"
              animate="visible"
              exit="hidden"
              // variants={slideVariants}
              className="text"
            >
              Live Now
            </motion.span>
            {/* ) : null} */}
          </NavLink>
        </Box>
      </Box>
      {/* 
      <Button
        className={`sportsbook-nav-btn ${location.pathname === '/sportsbook/live' || isLiveMatches ? 'active' : ''}`}
        onClick={() => handleSportsbookBtn('/sportsbook/live')}
      >
        <SvgIcon component="div" className="icon-box">
        </SvgIcon>
        <Typography variant="caption" className="text">
          Live Now
        </Typography>
      </Button> */}

      <Button
        className={`sportsbook-nav-btn ${location.pathname === '/sportsbook/mybets' ? 'active' : ''}`}
        onClick={() => handleAuthBtn('/sportsbook/mybets')}
      >
        <SvgIcon component="div" className="icon-box">
          {/* <BetslipIcon /> */}
        </SvgIcon>
        <Typography variant="caption" className="text">
          My Bets
        </Typography>
      </Button>

      <Button
        className={`sportsbook-nav-btn ${location.pathname === '/sportsbook/favourites' ? 'active' : ''}`}
        onClick={() => handleAuthBtn('/sportsbook/favourites')}
      >
        <SvgIcon component="div" className="icon-box">
          {/* <FavoritesIcon /> */}
        </SvgIcon>
        <Typography variant="caption" className="text">
          Favorites
        </Typography>
      </Button>
    </>
  );
};

export default NavRoutes;
