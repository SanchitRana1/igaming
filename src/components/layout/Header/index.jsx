/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useState, useEffect } from 'react';
import { Toolbar, useMediaQuery } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import NavLinks from './NavLinks';
import { HeaderWrapper } from './style';
import Popup from '../Popup';
import BtnWrapper from './BtnWrapper';
import MobileSidebar from './MobileSidebar/MobileSidebar';
import SearchField from './SearchFIeld';
import MobileNavLinks from './MobileNavLinks';

const Header = () => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('ml'));
  const [isAtTop, setIsAtTop] = useState(true);
  const navigate = useNavigate();

  const { loading, searchFieldText } = useSelector((state) => state.globalSearch);
  useEffect(() => {
    if (!loading && searchFieldText?.length) {
      navigate('/search');
    }
  }, [loading, searchFieldText, navigate]);

  useEffect(() => {
    function handleScroll() {
      // Check if the user has scrolled to the top
      const scrollTop = window.pageYOffset;
      if (scrollTop === 0) {
        setIsAtTop(true);
      } else {
        setIsAtTop(false);
      }
    }

    // Listen to scroll events
    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Empty dependency array to ensure effect runs only once on mount

  return (
    <>
      <HeaderWrapper className={`${isAtTop ? '' : 'scroll-top'}`}>
        <Toolbar>
          <Link to="/" className="brand-logo-box">
            <img src="/assets/images/brand-logo/Yeet.svg" alt="Brand Logo" />
          </Link>
          {isDesktop ? (
            <>
              <NavLinks />
              <SearchField />
              <BtnWrapper />
            </>
          ) : (
            <>
              <BtnWrapper />
              <MobileSidebar />
            </>
          )}
        </Toolbar>
        {isDesktop ? null : <MobileNavLinks />}
      </HeaderWrapper>
      <Popup />
    </>
  );
};

export default Header;
