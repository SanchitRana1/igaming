/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import Slider from 'react-slick';
// import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
// import { GameImg } from 'components/molecules/GameImage/index'

import './sportsSection.scss';
import { getTournamentDetails } from 'redux-thunk/thunk/tournament.thunk';
import { openErrorToaster } from 'helpers/toaster.helpers';
// import { favoriteGameHandlerGenric } from 'redux-thunk/thunk/game.thunk';

import { GameImg } from 'components/molecules/GameImage/index';
// import FavouriteIcon from 'components/molecules/FavouriteIcon/index';
import Loader from 'components/ui-kit/Loader/index';
import { LOADER_HANDLER_TYPES } from 'constants/index';

import { useNavigate } from 'react-router-dom/dist/index';
import { Typography } from '@mui/material/index';

import { momentConvertInTime } from 'helpers/moment.helpers';

// eslint-disable-next-line react/prop-types
const TournamentSportSection = ({ isOpt, isStartDate }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const { casinoTournamentGames } = useSelector((state) => state.games);
  const { tournamentDetails } = useSelector((state) => state.tournament);
  const { [LOADER_HANDLER_TYPES.submit]: loading } = useSelector(
    (state) => state.loader
  );

  const [gameId, setGameId] = useState(null);
  const getGames = () => {
    dispatch(
      getTournamentDetails({
        data: {
          offset: 0,
          limit: 20,
          type: casinoTournamentGames[0]?.gameCategory,
          userId: user?.id,
        },
      })
    );
  };
  useEffect(() => {
    if (!loading) {
      setGameId(null);
    }
  }, [loading]);
  // const handleFavouriteGame = (game) => {
  // 	if (!isLoggedIn) {
  // 		return openErrorToaster({ message: t('loginFirst') });
  // 	}
  // 	dispatch(
  // 		favoriteGameHandlerGenric({
  // 			gameData: game,
  // 			userId: user?.user?.id,
  // 			isPopupGames: true,
  // 		})
  // 	);
  // 	return null;
  // };
  const newData = new Date();
  const compareDate = momentConvertInTime(newData).slice(0, 12) === isStartDate;

  const onGamePlayRedirect = useCallback(
    (gme) => {
      if (isLoggedIn && isOpt && compareDate) {
        navigate(
          `/casino/play-game/${gme?.casinoGame?.uniqueId}/${gme?.casinoGame?.casinoProviderId}/${gme?.casinoGame?.name?.EN}/${gme?.casinoGame?.demoAvailable}/${gme?.tournamentId}`
        );
      } else if (!isLoggedIn) {
        openErrorToaster({ message: t('loginFirstPlay') });
      } else if (!isOpt) {
        openErrorToaster({ message: t('optFirstPlay') });
      } else {
        openErrorToaster({ message: t('startFirstPlay') });
      }
    },
    [isLoggedIn, isOpt, compareDate]
  );

  useEffect(() => {
    if (tournamentDetails?.length > 0) {
      if (isLoggedIn && user?.id) {
        getGames();
      } else if (!isLoggedIn) {
        getGames();
      }
    }
  }, [tournamentDetails, user]);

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
            infinite: false,
          },
        },
        {
          breakpoint: 769,
          settings: {
            slidesToShow: 5,
            slidesToScroll: 5,
            infinite: false,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 3,
            initialSlide: 3,
            infinite: false,
          },
        },
      ],
    }),
    []
  );

  // Sport book related !!

  return (
    <section className="golabl-casino-section">
      <div className="inner-heading">
        <img src="/assets/images/homePage/casino-heading-ico.png" alt="ARC" />
        <h4 className="text-uppercase">{t('tournamentsGames')}</h4>
      </div>
      <div className="slide-wrap p-0 m-0 sports-section">
        <Slider {...homeCasinoSettings}>
          {tournamentDetails?.tournament?.casinoTournamentGames?.map((game) => (
            <div className="">
              <div className="theme-card-wrap" style={{ padding: '0 5px' }}>
                <div className="theme-card">
                  <div className="casino-img-wrap">
                    <GameImg
                      shouldLoad={false}
                      imgSrc={
                        game?.casinoGame?.iconUrl.includes('nothing')
                          ? game?.casinoProvider?.iconUrl
                          : game?.casinoGame?.iconUrl
                      }
                    />
                    {/* {game?.casinoGame?.isFavorite && (
											<span
												onClick={() => handleFavouriteGame(game?.casinoGame)}
											>
												<FavouriteIcon
													fill={game?.casinoGame?.isFavorite ? 'red' : 'none'}
												/>
											</span>
										)} */}

                    <div className="card-overlay">
                      {loading && gameId === game?.casinoGame?.id ? (
                        <Loader variant={LOADER_HANDLER_TYPES.submit} />
                      ) : (
                        <>
                          <Typography onClick={() => onGamePlayRedirect(game)}>
                            <img
                              src="/assets/images/casino/play-btn.png"
                              alt="Play Btn"
                              className="play-now-button m-0"
                            />
                            <span className="play-now-text">
                              {t('playNow')}
                            </span>
                          </Typography>

                          {/* <Typography onClick={() => handleFavouriteGame(game)}>
														<FavouriteIcon
															fill={game?.isFavorite ? 'red' : 'none'}
														/>
													</Typography> */}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default React.memo(TournamentSportSection);
