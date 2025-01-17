import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { MobileSportsBookSidebarWrapper } from '../style';
import { BaseballIcon, BetslipIcon, FavoritesIcon, HomeIcon, LiveIcon } from '../../../../assets/icons';
import CustomDialog from '../../../common-ui/CustomDialog/CustomDialog';
import SportsFilterList from '../TournamentList';
import { toggleLoginModal } from '../../../../redux-saga/UI/UI.redux';
import { getSportsStart, setSelectedSport } from '../../../../redux-saga/sportsbook/sport/sport.redux';
import { setLiveMatches } from '../../../../redux-saga/sportsbook/setting/setting.redux';
import { getTournamentStart, resetTournament } from '../../../../redux-saga/sportsbook/tournament/tournament.redux';
import { resetTournamentMatches } from '../../../../redux-saga/sportsbook/matches/matches.redux';

const MobileSportsBookSidebar = () => {
  const [ dialogOpen, setSportsFilterListDialog ] = useState(false);
  const { sports, loading } = useSelector((state) => state.sportsbook.sport);
  const { pathname } = useLocation();
  const currLocation =
    pathname === '/sportsbook/favourites' ||
    pathname === '/sportsbook/live' ||
    pathname === '/sportsbook/mybets' ||
    pathname === '/sportsbook'
      ? pathname
      : '';

  const [ value, setValue ] = React.useState(currLocation);
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const isLiveMatches = useSelector((state) => state.sportsbook.setting.isLiveMatches);
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  const handleChange = (newValue) => {
    if (!isLoggedIn && (newValue === '/sportsbook/mybets' || newValue === '/sportsbook/favourites')) {
      dispatch(toggleLoginModal());
    } else {
      navigate(newValue);
      setValue(newValue);
      dispatch(resetTournamentMatches());
      dispatch(resetTournament());
      dispatch(setSelectedSport({ selectedSport: 0 }));
    }
    dispatch(setLiveMatches({ isLiveMatches: newValue === '/sportsbook/live' }));
  };

  useEffect(() => {
    const path =
      pathname === '/sportsbook/favourites' ||
      pathname === '/sportsbook/live' ||
      pathname === '/sportsbook/mybets' ||
      pathname === '/sportsbook'
        ? pathname
        : '';
    setValue(path);
  }, [ pathname ]);

  const handleSportOnChange = (sportId) => {
    setSportsFilterListDialog(true);
    dispatch(setSelectedSport({ selectedSport: sportId }));
    dispatch(getTournamentStart({ sportId, isLive: isLiveMatches }));
  };

  useEffect(() => {
    dispatch(getSportsStart());
  }, [ dispatch ]);

  return (
    <MobileSportsBookSidebarWrapper>
      <Box className="mobile-sportsbook-sidebar-wrap">
        <Box className="mobile-sportsbook-sidenav-box" mb={0.5}>
          <Tabs
            value={value}
            variant="scrollable"
            scrollButtons
            allowScrollButtonsMobile
            aria-label="scrollable force tabs example"
          >
            <Tab
              onClick={() => handleChange('/sportsbook')}
              icon={<HomeIcon />}
              label="Sports Home"
              value="/sportsbook"
            />
            <Tab
              onClick={() => handleChange('/sportsbook/live')}
              icon={<LiveIcon />}
              label="Live Now"
              value="/sportsbook/live"
            />
            <Tab
              onClick={() => handleChange('/sportsbook/mybets')}
              icon={<BetslipIcon />}
              label="My Bets"
              value="/sportsbook/mybets"
            />
            <Tab
              onClick={() => handleChange('/sportsbook/favourites')}
              icon={<FavoritesIcon />}
              label="Favorites"
              value="/sportsbook/favourites"
            />
          </Tabs>
        </Box>

        <Box className="mobile-sportsbook-sidenav-box">
          <Tabs variant="scrollable" scrollButtons allowScrollButtonsMobile aria-label="scrollable force tabs example">
            {!loading
              ? sports.length
                ? sports.map((sport) => (
                    <Tab
                      key={sport?.sportId}
                      value={sport?.sportId}
                      onClick={() => handleSportOnChange(sport?.sportId)}
                      icon={
                        sport?.imageUrl ? <img src={sport?.imageUrl} alt="" height="24" width="24" /> : <BaseballIcon />
                      }
                      label={sport?.sportName?.[ i18n.language ]}
                    />
                  ))
                : null
              : null}
          </Tabs>
        </Box>
      </Box>

      <CustomDialog dialogOpen={dialogOpen} handleDialogClose={() => setSportsFilterListDialog()}>
        <Typography variant="h1" className="dialog-title">
          Sportsbook Filter
        </Typography>
        <Box mb={0.5}>
          <SportsFilterList />
        </Box>
      </CustomDialog>
    </MobileSportsBookSidebarWrapper>
  );
};

export default MobileSportsBookSidebar;
