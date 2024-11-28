/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useMemo } from 'react';
import Slider from 'react-slick';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import AddCardIcon from '@mui/icons-material/AddCard';
// import { ROUTE_PATHS } from 'constants/index';
// import { getCasinoGamesList } from 'redux-thunk/thunk/game.thunk';
// import { openWarningToaster } from 'helpers/toaster.helpers'

import './PaymentProvider.scss';
import { getPaymentProvider } from 'redux-thunk/thunk/user.thunk';
import { getCasinoGamesStart } from '../../../../redux-saga/redux/casino/index';
// import { Link } from '../../../../../node_modules/@mui/material/index';

const PaymentProvider = () => {
  const { t } = useTranslation();
  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const { user, paymentProviderData } = useSelector((state) => state.user);
  const { casinoCategoriesList } = useSelector((state) => state.games);

  const getGames = () => {
    dispatch(
      getCasinoGamesStart({
        data: {
          offset: 0,
          limit: 20,
          type: casinoCategoriesList[0]?.gameCategory,
          userId: user?.id,
        },
      })
    );
  };
  useEffect(() => {
    dispatch(
      getPaymentProvider({
        page: 1,
        limit: 10,
      })
    );
  }, []);

  useEffect(() => {
    if (casinoCategoriesList?.length > 0) {
      if (isLoggedIn && user?.id) {
        getGames();
      } else if (!isLoggedIn) {
        getGames();
      }
    }
  }, [casinoCategoriesList, user]);

  const homeCasinoSettings = useMemo(
    () => ({
      initialSlide: 0,
      dots: false,
      infinite: false,
      arrows: true,
      speed: 600,
      autoplay: false,
      slidesToShow: 5,
      slidesToScroll: 5,

      responsive: [
        {
          breakpoint: 2000,
          settings: {
            slidesToShow: 8,
            slidesToScroll: 5,
          },
        },
        {
          breakpoint: 1700,
          settings: {
            slidesToShow: 7,
            slidesToScroll: 5,
          },
        },
        {
          breakpoint: 1500,
          settings: {
            slidesToShow: 6,
            slidesToScroll: 6,
          },
        },
        {
          breakpoint: 1300,
          settings: {
            slidesToShow: 5,
            slidesToScroll: 5,
          },
        },
        {
          breakpoint: 1050,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 4,
          },
        },
        {
          breakpoint: 800,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 4,
          },
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 3,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
          },
        },
      ],
    }),
    []
  );

  return (
    <section className="golabl-casino-section">
      <div className="inner-heading ">
        {/* <img src="/assets/images/homePage/casino-heading-ico.png" alt="ARC" /> */}
        <AddCardIcon />
        <h4 className="text-uppercase ms-2">{t('Payment Providers')}</h4>
        <a
          href={false}
          className="heading-link cursor-pointer"
        // onClick={(e) => {
        // 	e.preventDefault();
        // 	navigate(ROUTE_PATHS.CASINO);
        // }}
        >
          {/* {t('View All')} */}
        </a>
      </div>
      <div className="slide-wrap p-0 m-0 provider-section-css">  

<div className="slide-wrap p-0 m-0 provider-section">

  <Slider {...homeCasinoSettings}>
    <div className="col px-1" style={{background:"red"}}>
      <div className="provider-icon-bg-css">
      <div className="col px-1">
                    <img
                      src="\images\banner.png"
                      alt="live"
                      style={{ marginBottom: '10px' }}
                      width={20} height={20} 
                    />
                    <span>GIGADAT</span>
                  </div>
      </div>
    </div>  

       
  </Slider> 
</div>

      </div>
    </section>
  );
};
export default React.memo(PaymentProvider);
