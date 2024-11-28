/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useMemo } from 'react';
import Slider from 'react-slick';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { ROUTE_PATHS } from 'constants/index';
// import { getCasinoGamesList } from 'redux-thunk/thunk/game.thunk';
// import { openWarningToaster } from 'helpers/toaster.helpers'
import live from 'components/ui-kit/Icons/svg/pragmatic.svg';
import soccer from 'components/ui-kit/Icons/svg/evolution.svg';
import tabletennis from 'components/ui-kit/Icons/svg/nolimit.svg';
import fifa from 'components/ui-kit/Icons/svg/playngo.svg';
import basketball from 'components/ui-kit/Icons/svg/hacksaw.svg';
import icehockey from 'components/ui-kit/Icons/svg/relax.svg';
import volleyball from 'components/ui-kit/Icons/svg/bgaming.svg';
import tennisIcon from 'components/ui-kit/Icons/svg/pushgaming.svg';
import baseball from 'components/ui-kit/Icons/svg/elk.svg';
import handball from 'components/ui-kit/Icons/svg/spinomenal.svg';
import golf from 'components/ui-kit/Icons/svg/playtech.svg';
import boxing from 'components/ui-kit/Icons/svg/egt.svg';
import rugby from 'components/ui-kit/Icons/svg/redtiger.svg';
import ausssierules from 'components/ui-kit/Icons/svg/evoplay.svg';
import cycling from 'components/ui-kit/Icons/svg/wazdan.svg';
import bsg from 'components/ui-kit/Icons/svg/bsg.svg';
import netent from 'components/ui-kit/Icons/svg/netent.svg';
import microgaming from 'components/ui-kit/Icons/svg/microgaming.svg';
import gamomat from 'components/ui-kit/Icons/svg/gamomat.svg';
import endorphina from 'components/ui-kit/Icons/svg/endorphina.svg';
import CasinoIcon from '@mui/icons-material/Casino';

import './Provider.scss';
import { getCasinoGamesStart } from '../../../../redux-saga/redux/casino/index';

const Provider = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const { user } = useSelector((state) => state.user);
  const { casinoCategoriesList } = useSelector((state) => state.games);
  const { casinoProviders , casinoProvidersLoading } = useSelector((state) => state.sportbook.casino)

  // const { casinoSubCategories } = useSelector((state) => state.games)
  // const [games, setGames] = useState(null)

  // const { [LOADER_HANDLER_TYPES.submit]: loading } = useSelector(
  //   (state) => state.loader
  // )
  // const [gameId, setGameId] = useState(null)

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

  // useEffect(() => {
  //   if (casinoSubCategories) {
  //     setGames(casinoSubCategories)
  //   }
  // }, [casinoSubCategories])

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

  // useEffect(() => {
  //   if (!loading) {
  //     setGameId(null)
  //   }
  // }, [loading])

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
      slidesToScroll: 1,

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
      <div className="inner-heading">
        {/* <img src="/assets/images/homePage/casino-heading-ico.png" alt="ARC" /> */}
        <CasinoIcon />
        <h4 className="text-uppercase ms-2">{t('Casino Providers')}</h4>
        <a
          href={false}
          className="heading-link cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            navigate(ROUTE_PATHS.CASINO);
          }}
        >
          {/* {t('View All')} */}
        </a>
      </div>
      <div className="slide-wrap p-0 m-0 provider-section">

      {casinoProviders?.length > 0  ? 
        <Slider {...homeCasinoSettings}>
      
      {casinoProviders?.map((provider)=>(

          <div className="col px-1" style={{background:"red"}}>
            <div className="provider-icon-bg">
              <a href="#" className="col px-1">
              <img   src={provider?.thumbnailUrl || volleyball} alt=""  width={20} height={20} />
              
              </a>
              {/* <span>1020</span> */}
            </div>
          </div>  

        ))          
      }        
        </Slider> :         
      !casinoProvidersLoading && (     <div>
      <span className="d-block text-center text-muted p-4 small no-games">
        No Providers Available
           </span>  
           </div>)}
      </div>
    </section>
  );
};

export default React.memo(Provider);
