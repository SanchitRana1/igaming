/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// import HomeWrapper from './style';
// import FeaturedSlider from './FeaturedSlider';
// import ProvidersSlider from '../ProvidersSlider/ProvidersSlider';
// import CategoryGames from './CategoryGames';
// import LiveCasinoBets from './LiveCasinoBets';
import { toggleSignUpModal } from '../../../redux-saga/UI/UI.redux';
// import HomeBannerSlider from './HomeBanner/HomeBannerSlider';

const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('aff');
  const dispatch = useDispatch();

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/casino');
    }
    if (token && !isLoggedIn) dispatch(toggleSignUpModal());
  }, [token, isLoggedIn, dispatch, navigate]);

  return (
    <div>Casino</div>
  );
};

export default Home;
