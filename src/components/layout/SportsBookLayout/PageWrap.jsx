import React from 'react';
import { Outlet } from 'react-router-dom';
import Home from '../../../pages/Sportsbook/Home';

const PagesWrap = () => {
  console.log();

  return (
    <>
      <Home />
      <Outlet />
    </>
  );
}

export default PagesWrap;
