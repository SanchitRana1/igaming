/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useMemo } from 'react';
import Slider from 'react-slick';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { ROUTE_PATHS } from 'constants/index';
// import { getCasinoGamesList } from 'redux-thunk/thunk/game.thunk';
import SportsIcon from '@mui/icons-material/Sports';

import './sportsSection.scss';
import { SPORTS_ICON } from 'utils/sportsConstants';
import { isEmpty } from 'lodash';
import { getSports } from 'SportsBook/BetBalancer/Store/thunk/sports.thunk';
import { getCasinoGamesStart } from '../../../../redux-saga/redux/casino/index';

const SportSection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const { user } = useSelector((state) => state.user);
  const { casinoCategoriesList } = useSelector((state) => state.games);
  // Sport book related!!
  const sports = useSelector((state) => state?.SBsports?.sports);

  // const onGamePlayRedirect = useCallback(
  //   (game) => {
  //     const gameName = game?.gameName?.toLowerCase().replace(/\s+/g, '-')
  //     if (isLoggedIn) {
  //       navigate(`/casino/play-game/${gameName}`, { game, demo: false })
  //     } else if (game.hasDemo) {
  //       navigate(`/casino/play-game/${gameName}`, { game, demo: true })
  //     } else {
  //       openWarningToaster({ message: t('loginFirstPlay') })
  //     }
  //   },
  //   [isLoggedIn]
  // )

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
      autoplay: true,
      slidesToShow: 7,
      slidesToScroll: 7,

      responsive: [
        {
          breakpoint: 1025,
          settings: {
            slidesToShow: 6,
            slidesToScroll: 6,
          },
        },
        {
          breakpoint: 769,
          settings: {
            slidesToShow: 5,
            slidesToScroll: 5,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 3,
          },
        },
      ],
    }),
    []
  );

  // Sport book related !!

  useEffect(() => {
    if (isEmpty(sports)) {
      dispatch(getSports());
    }
  }, []);

  return (
    <section className="golabl-casino-section">
      <div className="inner-heading">
        {/* <img src="/assets/images/homePage/casino-heading-ico.png" alt="ARC" /> */}
        <SportsIcon />
        <h4 className="text-uppercase ms-2">{t('Sportsbook')}</h4>
        <a
          href={false}
          className="heading-link cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            navigate(ROUTE_PATHS.SPORTS);
          }}
        >
          {t('allGames')}
        </a>
      </div>
      <div className="slide-wrap p-0 m-0 sports-section">
        <Slider {...homeCasinoSettings}>
          {sports.map((sport) =>
            SPORTS_ICON[sport.providerId] ? (
              <div className="col px-1">
                <div className="sport-icon-bg">
                  <Link
                    to={`/sports/sport-events/? =${sport.providerId}`}
                    className="col px-1"
                  >
                    <img src={SPORTS_ICON[sport.providerId]} alt={sport.name} />
                    <span>{sport.name}</span>
                  </Link>
                </div>
              </div>
            ) : null
          )}
        </Slider>
      </div>
    </section>
  );
};

export default React.memo(SportSection);
