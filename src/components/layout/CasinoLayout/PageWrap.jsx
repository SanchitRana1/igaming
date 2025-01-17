/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import PageLayoutWrapper from './style';
import LeftSidebar from '../LeftSidebar';
import {
  getAllCategoriesStart,
  getAllOriginalSubCategoriesStart,
} from '../../../redux-saga/casino/category/category.redux';
import Footer from '../Footer';

const PagesWrap = () => {
  const dispatch = useDispatch();
  const [isSidebarToggle, setIsSidebarToggle] = useState(true);

  const toggleActive = () => {
    setIsSidebarToggle(!isSidebarToggle);
  };

  useEffect(() => {
    dispatch(getAllCategoriesStart({}));
    dispatch(getAllOriginalSubCategoriesStart({}));
  }, [dispatch]);

  return (
    <>
      <PageLayoutWrapper className={`${isSidebarToggle ? 'side-navbar-expand' : ''}`}>
        <Box className="main-content-holder">
          <Outlet />
        </Box>
        <LeftSidebar isSidebarToggle={isSidebarToggle} toggleActive={toggleActive} />
      </PageLayoutWrapper>
      <Footer isSidebarToggle={isSidebarToggle} />
    </>
  );
};

export default PagesWrap;
