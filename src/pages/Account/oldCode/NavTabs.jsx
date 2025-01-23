import { Tab, Tabs } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { getUserDataStart } from '../../../redux-saga/user/user.redux';

const NavTabs = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [ value, setValue ] = useState('/account/profile');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    handleChange('', location.pathname);
  }, [ location.pathname ]);

  useEffect(() => {
    dispatch(getUserDataStart({ userLoading: true, call: true }));
  }, [ dispatch ]);

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      variant="scrollable"
      scrollButtons
      allowScrollButtonsMobile
      aria-label="scrollable force tabs example"
      className="my-account-navigation"
    >
      <Tab component={Link} value="/account/profile" to="/account/profile" label="Profile" />
      <Tab component={Link} value="/account/transactions" to="/account/transactions" label="Transactions" />
      {/* <Tab component={Link} value="/account/rewards" to="/account/rewards" label="Rewards" /> */}
      {/* <Tab component={Link} value="/account/affiliate" to="/account/affiliate" label="Affiliate" /> */}
      <Tab component={Link} value="/account/settings" to="/account/settings" label="Settings" />
    </Tabs>
  );
};

export default NavTabs;
