import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { Skeleton , Box , Grid} from '@mui/material/index';
import { groupBy } from "lodash";
// import { getCategoryData } from 'redux-thunk/thunk/general.thunk';
import { getAllCurrencyStart } from 'redux-thunk/thunk/gameSetting';
import { setGameCategoryId } from 'redux-thunk/redux/slices/games.slice';
import { setTab } from 'redux-thunk/redux/slices/lobby.slice';
import { openErrorToaster } from 'helpers/toaster.helpers';
// import BannerSection from 'pages/Home/components/BannerSection/index';
import { getAuthToken } from 'helpers/cookie.helpers';
import { CASINO_TABS, INITIAL_CASINO_LIMIT, LOADER_HANDLER_TYPES } from 'constants/index';
import CustomSlider from 'components/layout/CustomSlider/index';
import SearchBar from './components/SearchBar/index';
import GamesBar from './components/GamesBar/index';
import './casino.scss';

// import FilteredGames from './components/FilteredGames/index';
// import FavoriteGames from './components/FavoriteGames/index';
// import RecentGames from './components/RecentGames/index';
import { getRecentGameStart, getCasinoGamesStart, addToFavGamesStart, getCasinoFavoritesStart } from '../../redux-saga/redux/casino/index';
import CasinoTopBanner from './components/Lobby/Components/CasinoTopBanner/index';
import RecentGames from './components/RecentGames/index';
import FavoriteGames from './components/FavoriteGames/index';
import { makeStyles } from '@mui/styles';
import CasinoGameCard from './components/Lobby/Components/CasinoGameCard/index';
import Slider from 'react-slick';
import { isMobileOnly } from 'react-device-detect';
import Loader from 'components/ui-kit/Loader/index';





const useStyles = makeStyles((theme) => ({
  skeletonParent: {
    position: "relative",
    width: "94.3% !important",
    margin: "0 auto",
    padding: "16px",
    aspectRatio:"1/1",
    marginTop: "30px",
    // height: "17vh",
    [theme.breakpoints.down("sm")]: {
      // height: "13.5vh",
    },
  },
  skeleton: {
    height: "100% !important",
    position: "absolute !important",
    top: 0,
    left: 0,
    display: "inline-block !important",
    zIndex: 999,
    width: "100% !important",
    borderRadius: "10px !important",
  },
  skeletonStyle: {
    height: "100%",
    width: "100%",
    opacity: 0,
  },
}));

const Casino = () => {
  const dispatch = useDispatch();
  const token = getAuthToken();
  const classes = useStyles();
  const { t } = useTranslation();
  const { tab } = useSelector((state) => state?.lobby);
  const [searchVal, setSearchVal] = useState(null);

  // const { casinoSubCategories } = useSelector((state) => state.games);
  const { categoriesData } = useSelector((state) => state.general);
  const { userInfo } = useSelector((state) => state?.sportbook?.userInfo) || {}
  // eslint-disable-next-line no-unused-vars
  const { casinoGames: categoryData, casinoGames, casinoGamesLoading } = useSelector((state) => state.sportbook.casino)
  const { gameCategory = '' } = useParams();
  const isLoggedIn = !!getAuthToken();

  const newData = categoryData?.rows?.map((data) => (
    {
      ...data,
      gameCategoryId: data?.GameCategory?.gameCategoryId
    }
  ))
  const categoryWiseGames = newData &&  Object.values(groupBy(newData, 'gameCategoryId'))

  const toggleVisible = () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 500) {
      // setShowScrollBtn(true)
    } else if (scrolled <= 500) {
      // setShowScrollBtn(false)
    }
  };

  useEffect(() => {
    document.title = 'Online Casino | Blackjack, Roulette & Slots | betski';
  }, [])

  const handleFavouriteGame = (game) => {
    if (!token) {
      return openErrorToaster({ message: t('loginFirst') });
    }
    dispatch(
      addToFavGamesStart({
        casinoGameId: game?.casinoGameId,
        userId: userInfo?.id,
      })
    );
    return {}
  };

  useEffect(() => window.scrollTo(0, 0), [gameCategory]);

  useEffect(() => {
    dispatch(getAllCurrencyStart());
    // if (!generalData) dispatch(getCategoryData());
    window.scrollTo(0, 0);
    return () => {
      window.removeEventListener('scroll', toggleVisible);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (gameCategory) {
      dispatch(setTab(gameCategory));
      if (categoriesData?.casinoCategories) {
        categoriesData?.casinoCategories?.find(({ name, id }) => {
          if (name?.EN === gameCategory) {
            dispatch(setGameCategoryId(id));
          }
          return null;
        });
      }
    } else if (tab === 'lobby') {
      // dispatch(setGameCategoryId(2));
    }
  }, [categoriesData]);

  useEffect(() => {
    if (tab === t('recentPlayGame') && isLoggedIn) {
      dispatch(getRecentGameStart({
        limit: 10, pageNo: 1
      }));
    }
  }, [tab]);


  useEffect(()=>{
    dispatch(
      getCasinoGamesStart({
        userId: userInfo?.id,
        pageNo: 1,
        limit: 12,
        search: searchVal,
      })
    );
  },[])

  const timeRef = useRef();
  useEffect(() => {
    clearTimeout(timeRef.current);
    timeRef.current = setTimeout(() => {
      if (tab === CASINO_TABS.FAVOURITE) {
        dispatch(
          getCasinoFavoritesStart({
            limit: INITIAL_CASINO_LIMIT,
            pageNo: 1,
            search: searchVal,
          })
        );
      }
      else {
        dispatch(
          getCasinoGamesStart({
            userId: userInfo?.id,
            pageNo: 1,
            limit: 12,
            // categoryId: `["${id}"]`,
            search: searchVal,
            // categoryId: categoryId ? `["${categoryId}"]` : [],
            // providerId:
            //   provider?.length > 0
            //     ? `[${provider.flatMap((id) => `"${id.value}"`)?.toString()}]`
            //     : [],
          })
        );
      }
    }, 500);
    return () => {
      timeRef.current && clearTimeout(timeRef.current);
    };
  }, [searchVal, tab]);

  const settings = {
    infinite: false,
    slidesToShow: 6,
    slidesToScroll: 6,
    // autoplay: true,
    autoplaySpeed: 2000,
    initialSlide: 0,
    dots: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
          infinite: false,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 5,
          infinite: false,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          infinite: false,
          slidesToScroll: 1
        }
      }
    ]
  };

  const skeletons = isMobileOnly ? Array(3).fill(null) : Array(7).fill(null);


  return (
    <div className='main-layout-spacing'>
      <CasinoTopBanner />
      {tab !== t('recentPlayGame') && <SearchBar searchVal={searchVal} setSearchVal={setSearchVal} />}
      {[t('recentPlayGame')].includes(tab) && <div  />}
      <GamesBar />

      <section className="section-space">
        <div className="tab-content">
          <div
            className={`tab-pane fade show favouriteContainer ${tab === t('favorite') ? 'active' : ''
              }`}
            id="viewFavGames"
            role="tabpanel"
          >
            <FavoriteGames />
          </div>
          <div
            className={`tab-pane fade show  ${tab === t('recentPlayGame') ? 'active' : ''
              }`}
            id="viewFavGames"
            role="tabpanel"
          >
            <RecentGames />
          </div>
          {((tab !== t('recentPlayGame') && tab !== t('favorite')) || tab === "lobby") && (
            // eslint-disable-next-line no-nested-ternary
            searchVal?.length > 0 ?
              casinoGamesLoading ? <Loader variant={LOADER_HANDLER_TYPES.content}/> :
              categoryWiseGames?.[0]?.length > 0 ?
                <div className='filter-search-section'>

                  {categoryWiseGames?.[0]?.map((game) => (
                    // <div   className="">
                    <div className="theme-card-wrap">
                      <div className="theme-card">
                        <CasinoGameCard
                          game={game}
                          handleFavouriteGame={handleFavouriteGame}
                        />
                      </div>
                    </div>
                    // </div>
                  ))}
                </div> :
                (!casinoGamesLoading) && <span className="d-block text-center text-muted p-4 small no-games">
                  No Games Found
                </span>

              : (<div
                className={`tab-pane fade show ${tab !== t('favorite') ? 'active' : ''
                  }`}
                id="viewAllGames"
                role="tabpanel"
              >
                {
                  categoryWiseGames?.length  ?
                    categoryWiseGames?.map((casinoGame) => (
                      <CustomSlider
                        name={casinoGame?.[0]}
                        games={casinoGame}
                        handleFavouriteGame={handleFavouriteGame}
                        casinoGamesLoading={casinoGamesLoading}
                      // searchVal={searchVal}
                      />
                    )) :

<>
                    {casinoGamesLoading
                      &&
                      <Grid >
                      <Slider {...settings} arrows={false}>
                        {skeletons.map((_, index) => (
                            <Box   className={classes.skeletonParent}>
                              <img
                                Src={"/images/defaultImage .jpg"}
                                className={classes.skeletonStyle}
                              />
                              <Skeleton
                                variant="rectangular"
                                className={classes.skeleton}
                              />
                            </Box>
                          ))}
                      </Slider>
                    </Grid>
                    }
                   {!casinoGamesLoading && categoryWiseGames?.length === 0 && <span className="d-block text-center text-muted p-4 small no-games">
                      No Games Found
                    </span>}
                    </>
 } </div>)
          )}
        </div>
      </section>
    </div>
  );
};

export default Casino;
