import React from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { MyBetsNavbarWrapper } from './style';
import BetsTimeFilter from './BetsTimeFilter';
import { BET_FILTER, MY_BETS_TRANSACTION_LIMIT } from '../../../constants';
import { getMyBetsStart } from '../../../redux-saga/sportsbook/myBets/myBets.redux';

const MyBetsNavbar = ({ dispatch }) => {
  const betFilter = useSelector((state) => state.sportsbook.myBets.betFilter);

  const handleChange = (event, newValue) => {
    dispatch(getMyBetsStart({ settlementStatus: newValue, page: 1, limit: MY_BETS_TRANSACTION_LIMIT }));
  };

  return (
    <MyBetsNavbarWrapper>
      <Box className="navbar-wrap">
        <Tabs
          value={betFilter}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons
          allowScrollButtonsMobile
          aria-label="scrollable force tabs example"
        >
          <Tab component={Link} to="#" label="Open" value={BET_FILTER.IN_GAME} />
          <Tab component={Link} to="#" label="Won" value={BET_FILTER.WON} />
          <Tab component={Link} to="#" label="Lost" value={BET_FILTER.LOST} />
          <Tab component={Link} to="#" label="Cashed Out" value={BET_FILTER.CASHOUT} />
          {/* <Tab component={Link} to="#" label="Cancelled" value={BET_FILTER.CANCELLED} /> */}
          <Tab component={Link} to="#" label="Refunded" value={BET_FILTER.REFUNDED} />
          <Tab component={Link} to="#" label="Others" value={BET_FILTER.OTHERS} />
        </Tabs>

        <Box className="bets-filter-wrap">
          <Box className="bets-format-dropdown-box">
            <BetsTimeFilter />
          </Box>
        </Box>
      </Box>
    </MyBetsNavbarWrapper>
  );
};

export default MyBetsNavbar;
