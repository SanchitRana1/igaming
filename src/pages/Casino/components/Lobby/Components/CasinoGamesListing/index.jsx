/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyles } from '@mui/styles';
import Slider from 'react-slick';
import { Typography , CircularProgress, Grid , Box ,Skeleton} from '@mui/material';
// import { getAuthToken } from 'helpers/cookie.helpers';
import Provider from 'pages/Home/components/Provider/index';
import PaymentProvider from 'pages/Home/components/PaymentProvider/index';
import { openErrorToaster } from 'helpers/toaster.helpers';
import { groupBy } from 'lodash';
import { addToFavGamesStart, getCasinoGamesStart, getRecentGameStart } from '../../../../../../redux-saga/redux/casino/index';
import GamesHeader from '../GamesHeader/index';
import RecentGameCard from '../RecentGameCard/index';
import SlotGameCard from '../SlotGameCard/index';
import { isMobile, isMobileOnly } from 'react-device-detect';


const useStyles = makeStyles((theme) => ({
  skeletonParent: {
    position: "relative",
    width: "94.3% !important",
    margin: "0 auto",
    padding: "16px",
    // marginTop: "30px",
    aspectRatio:"1/1",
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
  skeletonParentWrap:{
    "& .slick-slide" : {      
      marginRight: "0rem !important"
    }
  }
}));

const CasinoGamesListing = (props) => {
  const { homeCasinoSettings } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  // const isLoggedIn = !!getAuthToken();
  const { t } = useTranslation();
  const navigate = useNavigate()
  const { casinoGames: categoryData, casinoGames, casinoGamesLoading } = useSelector((state) => state.sportbook.casino)
  const { userInfo } = useSelector((state) => state?.sportbook?.userInfo) || {}
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const { recentGameData, recentGameLoading } = useSelector((state) => state.sportbook.casino);
  const newData = categoryData?.rows?.map((data) => (
    {
      ...data,
      gameCategoryId: data?.GameCategory?.gameCategoryId
    }
  ))
  const categoryWiseGames = Object.values(groupBy(newData, 'gameCategoryId'))


  useEffect(() => {
    if (isLoggedIn) {
      dispatch(getRecentGameStart({
        limit: 10, pageNo: 1
      }))
    }
  }, [isLoggedIn]);

  useEffect(() => {

    dispatch(
      getCasinoGamesStart({
        userId: userInfo?.id,
        pageNo: 1,
        limit: 12,
      })
    );
  }, []);



  const handleFavouriteGame = (game) => {
    if (!isLoggedIn) {
      return openErrorToaster({ message: t('loginFirst') });
    }
    return dispatch(
      addToFavGamesStart({
        casinoGameId: game?.casino_game_id,
        recentGame: true
      })
    );
  };

  const handleFavouriteSlotGame = (game) => {
    if (!isLoggedIn) {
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

  const handleViewAll = () => {
    navigate(`/casino/view-all/${categoryWiseGames?.[0]?.[0]?.GameCategory?.gameCategoryId || 1}`)
  }

  const skeletons = isMobileOnly ? Array(3).fill(null) : Array(7).fill(null);


  const recentGamesAvailable = recentGameData?.recentsGames?.length > 0;

  return (
    <>

{/* {loading && pageNum.current === 1 ? (
        Array(providerSlider)
          .fill(null)
          .map((_, index) => {
            return (
              <Grid key={index}>
                <Slider {...settings} arrows={false}>
                  {skeletons.map((_, index) => {
                    return (
                      <Box key={`${index}`} className={classes.skeletonParent}>
                        <CustomImg
                          origSrc={"/images/game-default.webp"}
                          className={classes.skeletonStyle}
                        />
                        <Skeleton
                          variant="rectangular"
                          className={classes.skeleton}
                        />
                      </Box>
                    );
                  })}
                </Slider>
              </Grid>
            );
          }) */}

      {isLoggedIn &&
        <section
          // key={`globa-casino-section ${1}`}
          className="golabl-casino-section"
        >
        {  <GamesHeader title="Recently Played" recentGameData={recentGameData} />}
        {recentGamesAvailable &&  <div className="slide-wrap p-0 m-0">
            <Slider
              {...homeCasinoSettings}
            // infinite={!(recentGameData?.recentsGames?.length < 10)}
            >
              {recentGamesAvailable &&
                recentGameData?.recentsGames?.map((game) => (
                  <div key={`gamesubCat ${game.id}`} className="col px-1">
                    <RecentGameCard game={game} handleFavouriteGame={handleFavouriteGame} />
                  </div>
                ))}
            </Slider>
          </div>}
         


          {!recentGamesAvailable && !recentGameLoading && (
            <span className="d-block text-center text-muted p-4 small no-games">
              {t('noGames')}
            </span>
          )}
        </section>}
          {recentGameLoading &&
          <Grid className={classes.skeletonParentWrap}>
              <Slider {...homeCasinoSettings} arrows={false}>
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
            </Grid>}
      

      {categoryWiseGames?.[0]?.length > 0 &&
       <section
        className="golabl-casino-section"
        key={`globa-casino-section ${1}`}
      >
        <div className="slotWrapper">
          <img src="/images/outputSlotImage.png" alt="slot" height={20} width={20} />
          <Typography className="gameCategoryHomepage">{categoryWiseGames?.[0]?.[0]?.GameCategory?.name?.en || 'SLOTS'}</Typography>

          <a href="" className="heading-link" onClick={() => handleViewAll()}>
            {t('viewAll')}
          </a>
        </div>
        <div className="slide-wrap p-0 m-0">
          {categoryWiseGames?.[0]?.length > 0 && <Slider
            {...homeCasinoSettings}
          // infinite={!(categoryWiseGames?.[0]?.length < 10)}
          >

            {categoryWiseGames?.[0]?.length > 0 &&
              categoryWiseGames?.[0]?.map((game) => (
                <div key={`gamesubCat ${game.id}`} className="col px-1">
                  <SlotGameCard game={game} handleFavouriteGame={handleFavouriteSlotGame} />
                </div>
              ))}
            {categoryWiseGames?.[0]?.length > 6 &&
              <div onClick={() => handleViewAll()} className='see-all-card-container cursor-pointer' >
                <div className='see-all-card'>
                  <img src="/images/sportsbook/seeAllImgage.png" alt="Sports Banner" />
                </div>
                <span>See All</span>
              </div>}

          </Slider>}
        </div>
      </section>}

      { casinoGamesLoading &&
            <Grid className={classes.skeletonParentWrap}>
                <Slider {...homeCasinoSettings} arrows={false}>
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

      <PaymentProvider />
      <Provider />
    </>
  );
};

export default CasinoGamesListing;

CasinoGamesListing.propTypes = {
  homeCasinoSettings: PropTypes.arrayOf({
    initialSlide: PropTypes.number,
    dots: PropTypes.bool,
  }).isRequired,
};
