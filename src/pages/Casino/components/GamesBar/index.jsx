import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { setGameCategoryId } from 'redux-thunk/redux/slices/games.slice';
import { isMobile } from 'react-device-detect';
import HomeIcon from '@mui/icons-material/Home';
import FavoriteIcon from '@mui/icons-material/Favorite';
import {
  setProvider,
  setSearchGame,
  setTab,
} from 'redux-thunk/redux/slices/lobby.slice';
import {
  Box,
  Grid,
  Tooltip,
  Typography,
  Button
} from '@mui/material';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import GamesIcon from '@mui/icons-material/Games';
// import { ReactSelect } from 'components/molecules/ReactSelect/index';
import { HouseIcon } from 'components/ui-kit/Icons/iconComponents/HouseIcon';
// import HomeIcon from '@mui/icons-material/Home';// import { FavouriteGreyIcon } from 'components/ui-kit/Icons/iconComponents/FavouriteGreyIcon';
// import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import { defaultSubCategoryIcon } from 'constants/casinoIcon';
import { ROUTE_PATHS } from 'constants/index';
import { startCase } from 'lodash';
import { getAuthToken } from 'helpers/cookie.helpers';
import { openErrorToaster } from 'helpers/toaster.helpers';
// / import { Box } from "@mui/material/index";
import useStyles from './style'

const GamesBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const classes = useStyles()
  const { t } = useTranslation();
  const location = useLocation();

  const token = !!getAuthToken()
  // const { tab, provider } = useSelector((state) => state?.lobby);
  const {
    // casinoProviders,
    casinoCategories
  } = useSelector(state => state.sportbook.casino)

  const getCategoryGames = (item) => {
    navigate(`/casino/${item?.name?.en}`);
    dispatch(setTab(item?.name?.en));
    dispatch(setProvider([]));
    dispatch(setGameCategoryId(item?.gameCategoryId));
  };

  const getAllCategoryGames = () => {
    navigate(ROUTE_PATHS.CASINO);
    dispatch(setProvider([]));
    dispatch(setTab('lobby'));
    dispatch(setGameCategoryId(''));
  };

  const getFavoriteGames = () => {
    navigate(`/casino/${t('favorite')}`);
    dispatch(setProvider([]));
    dispatch(setSearchGame(''));
    dispatch(setTab(t('favorite')));
    dispatch(setGameCategoryId(''));
  };
  // const getRecentGames = () => {
  //   navigate(`/casino/${t('recentPlayGame')}`);
  //   dispatch(setTab(t('recentPlayGame')));
  // };
  // const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)
  const categoriesList = casinoCategories ? [...casinoCategories] : []

  categoriesList?.forEach((item, i) => {
    if (item?.name?.en?.toLowerCase() === 'slot') {
      categoriesList?.splice(i, 1);
      categoriesList?.unshift(item);
    }
  });

  // const providerOptions = useMemo(() =>
  //   casinoProviders?.map(({ name, casinoProviderId }) => ({
  //     label: startCase(name.en),
  //     value: casinoProviderId,
  //   })) || [],
  //   [casinoProviders]
  // );

  const CasinoPage = location.pathname === "/casino/home";
  // const IsMybetPage = location.pathname === "/account/casino-bet-history";
  const IsFavouritePage = location.pathname === "/casino/Favorites"
  // const IsRecentPage = location.pathname === "/casino/Recent%20Played%20Game"


  return (
    // <div className="d-flex justify-content-between casino-filter-wrap row align-items-center">
    //   <div
    //     className={`col-lg-8 col-sm-12 casino-category-buttons pe-0 m-xl-0 d-flex ${tab === t('recentPlayGame') || tab === t('favorite')
    //       ? 'col-lg-12'
    //       : 'col-lg-8'
    //       }`}
    //   >
    //     <button
    //       type="button"
    //       className={`d-flex align-items-center justify-content-between  btn btn-primary ${tab === 'lobby' ? 'active' : ''
    //         }`}
    //       onClick={getAllCategoryGames}
    //     >
    //       <HouseIcon />
    //       {t('all')}
    //     </button>

    //     {token && (
    //       <button
    //         type="button"
    //         className={`d-flex align-items-center justify-content-between  btn btn-primary ${tab === t('favorite') ? 'active' : ''
    //           }`}
    //         onClick={getFavoriteGames}
    //       >
    //         <FavouriteGreyIcon />
    //         {t('favorite')}
    //       </button>
    //     )}
    //     {isLoggedIn && (
    //       <button
    //         type="button"
    //         className={`d-flex align-items-center justify-content-between  btn btn-primary ${tab === t('recentPlayGame') ? 'active' : ''
    //           }`}
    //         onClick={getRecentGames}
    //       >
    //         <AccessTimeFilledIcon />
    //         {t('recentPlayGame')}
    //       </button>
    //     )}

    //     {categoriesList &&
    //       categoriesList?.map((item) => (
    //         // <Box className={classes.activeItem}>
    //         <button
    //           type="button"
    //           key={`casinoCategoriesList ${item?.gameCategoryId}`}
    //           className={`d-flex align-items-center justify-content-between  btn btn-primary ${tab === item?.name?.en ? 'active' : ''}`}
    //           onClick={() => {
    //             getCategoryGames(item);
    //           }}
    //         >
    //           {item?.iconUrl ? (
    //             <img height={20} width={20} src={item?.iconUrl} alt="icon" />
    //           ) : (
    //             defaultSubCategoryIcon
    //           )}
    //           {startCase(item.name?.en)}
    //         </button>
    //         // </Box>
    //       ))}
    //   </div>

    //   <div
    //     className={`col-lg-4 col-sm-12 mb-3 ${(tab === t('recentPlayGame') || tab === t('favorite')) &&
    //       'display-none'
    //       }`}
    //   >
    //     <ReactSelect
    //       options={providerOptions}
    //       className="selectProvider"
    //       classNamePrefix="selectProvider"
    //       placeholder="Select Providers"
    //       value={provider || []}
    //       onChange={(item) => {
    //         dispatch(setProvider(item));
    //       }}
    //       isMulti
    //     />
    //   </div>
    // </div>
    /// ///////////////////Caino NavBar/////////////////////////////////

    <>

      {!isMobile && <Grid className={classes.sportsBookSubHeaderRight}>
        {!isMobile && (
          <Box className={classes.activeItem}>
            <Link to="/casino/home" onClick={getAllCategoryGames}>
              <Tooltip
                title={t('SUBHEADER.LOBBY')}
                placement="top"
                arrow
                classes={{
                  tooltip: classes.toolTipWrap,
                  arrow: classes.toolTipArrow,
                }}
              >
                <Grid className={`${classes.activeImg}  ${CasinoPage ? classes.casinoHome : classes.liveGames}`}>
                  <HomeIcon />
                  <Typography
                    className={`${CasinoPage && classes.activeLink}  ${classes.categoryImage}`}
                  >
                    {t('SUBHEADER.LOBBY')}
                  </Typography>
                </Grid>
              </Tooltip>
            </Link>
          </Box>
        )}
        {/* {!isMobile && (
  <Box className={classes.activeItem}>
    <Tooltip
      title={t('SUBHEADER.MYBETS')}
      placement="top"
      arrow
      classes={{
        tooltip: classes.toolTipWrap,
        arrow: classes.toolTipArrow,
      }}
    >
      <Grid
        className={classes.activeImg}
        onClick={() => {
          if (token) {
            navigate("/account/casino-bet-history");
          } else {
            openErrorToaster({
              message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE'),
            });
          }
        }}
      >
        <img
          className={classes.mybetImg}
          src={`/images/sportsbook/${IsMybetPage ? 'My Bets Yellow.svg' : 'My Bets White.svg'
            }`}
          alt="Sports Icon"
        />
        <Typography
          className={`${IsMybetPage && classes.activeLink}`}
        >
          {t('SUBHEADER.MYBETS')}
        </Typography>
      </Grid>
    </Tooltip>
  </Box>
)} */}
        {!isMobile && (
          <Box className={classes.activeItem}>
            <Tooltip
              title={t('SUBHEADER.FAVOURITE')}
              placement="top"
              arrow
              classes={{
                tooltip: classes.toolTipWrap,
                arrow: classes.toolTipArrow,
              }}
            >
              <Grid
                className={classes.activeImg}
                onClick={() => {
                  if (token) {
                    navigate("/casino/Favorites");
                    getFavoriteGames()
                  } else {
                    openErrorToaster({
                      message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE'),
                    });
                  }
                }}
              >
                <img
                  className={classes.favouriteImg}
                  src={`/images/sportsbook/${IsFavouritePage
                    ? 'Favourite Yellow.svg'
                    : 'Favourite White.svg'
                    }`}
                  alt="Sports Icon"
                />
                <Typography
                  className={`${IsFavouritePage && classes.activeLink}  ${classes.categoryImage}`}
                >
                  {t('SUBHEADER.FAVOURITE')}
                </Typography>
              </Grid>
            </Tooltip>
          </Box>
        )}

        {/* {!isMobile && (
  <Box className={classes.activeItem}>
    <Tooltip
      title="By country"
      placement="top"
      arrow
      classes={{
        tooltip: classes.toolTipWrap,
        arrow: classes.toolTipArrow,
      }}
    >
      <Grid
        className={classes.activeImg}
        onClick={getRecentGames}
      >
         <AccessTimeFilledIcon />
        <Typography
          className={`${location.pathname.includes("recentPlayGame") && classes.activeLink}`}
        >
          Recent Games
        </Typography>
      </Grid>
    </Tooltip>
  </Box>
)} */}


        {!isMobile && (
          categoriesList &&
          categoriesList?.map((item) => (
            <Box className={classes.activeItem}>
              <Tooltip
                title={startCase(item.name?.en)}
                placement="top"
                arrow
                classes={{
                  tooltip: classes.toolTipWrap,
                  arrow: classes.toolTipArrow,
                }}
              >
                <Grid
                  className={classes.activeImg}
                  onClick={() => { getCategoryGames(item) }}
                >
              {   item?.iconUrl ? (
    <img height={20} width={20} src={item?.iconUrl} alt="icon" />
  ) : location.pathname.includes(item?.name?.en) ? (
    <img src="/images/slotYellow.png" alt="slot" height={20} width={20} />
  ) : (
    <img src="/images/outputSlotImage.png" alt="slot" height={20} width={20} />
  )
}

                  <Typography
                    className={`${location.pathname.includes(item?.name?.en) && classes.activeLink} ${classes.categoryImage}`}
                  >

                    {startCase(item.name?.en)}
                  </Typography>
                </Grid>
              </Tooltip>
            </Box>
          )))}


        {!isMobile && (
          <Box className={classes.activeItem}>
            <Tooltip
              title="Live Casino"
              placement="top"
              arrow
              classes={{
                tooltip: classes.toolTipWrap,
                arrow: classes.toolTipArrow,
              }}
            >
              <Grid
                className={`${classes.activeImg} `}
              // onClick={getRecentGames}
              >
                <LiveTvIcon />
                <Typography
                  className={`${location.pathname.includes("recentPlayGame") && classes.activeLink}  ${classes.categoryImage}`}
                >
                  Live Casino
                </Typography>
              </Grid>
            </Tooltip>
          </Box>
        )}

        {!isMobile && (
          <Box className={classes.activeItem}>
            <Tooltip
              title="Game Shows"
              placement="top"
              arrow
              classes={{
                tooltip: classes.toolTipWrap,
                arrow: classes.toolTipArrow,
              }}
            >
              <Grid
                className={classes.activeImg}
              // onClick={null}
              >
                <GamesIcon />
                <Typography
                  className={`${location.pathname.includes("recentPlayGame") && classes.activeLink}  ${classes.categoryImage}`}
                >
                  Game Shows
                </Typography>
              </Grid>
            </Tooltip>
          </Box>
        )}



        {/* //////////////////////Caino NavBar///////////////////////////////// */}

      </Grid>}


      {isMobile && (
        <Grid className={classes.sportsMegaMenuContent}>
          {isMobile && (
            <Grid className={classes.sportbtnWrap}>
              <Button
                onClick={() => {
                  if (token) {
                    getAllCategoryGames()
                  } else {
                    openErrorToaster({ message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE') });
                  }
                }}
                className={`${classes.sportbtn} ${CasinoPage ? classes.casinoHome : classes.liveGames}`}
              >
                <HomeIcon />
                <Typography className={`${CasinoPage && classes.activeLink}`}>Lobby</Typography>
              </Button>
            </Grid>
          )}



          {isMobile && (
            categoriesList &&
            categoriesList?.map((item) => (
              <Box className={classes.activeItem}>
                <Tooltip
                  title={startCase(item.name?.en)}
                  placement="top"
                  arrow
                  classes={{
                    tooltip: classes.toolTipWrap,
                    arrow: classes.toolTipArrow,
                  }}
                >
                  <Grid
                    className={classes.activeImg}
                    onClick={() => { getCategoryGames(item) }}
                  >
                   {
  // eslint-disable-next-line no-nested-ternary
  item?.iconUrl ? (
    <img height={20} width={20} src={item?.iconUrl} alt="icon" />
  ) : location.pathname.includes(item?.name?.en) ? (
    <img src="/images/slotYellow.png" alt="slot" height={20} width={20} />
  ) : (
    <img src="/images/outputSlotImage.png" alt="slot" height={20} width={20} />
  )
}
                    <Typography
                      className={`${location.pathname.includes(item?.name?.en) && classes.activeLink} ${classes.categoryImage}`}
                    >

                      {startCase(item.name?.en)}
                    </Typography>
                  </Grid>
                </Tooltip>
              </Box>
            )))}


          {isMobile && (
            <Grid className={classes.sportbtnWrap}>
              <Button
                onClick={() => {
                  if (token) {
                    navigate("/casino/Favorites");
                    getFavoriteGames()
                  } else {
                    openErrorToaster({
                      message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE'),
                    });
                  }
                }}
                className={`${classes.sportbtn} ${classes.liveGames}`}
              >
                <img
                  className={classes.favouriteImg}
                  src={`/images/sportsbook/${IsFavouritePage
                    ? 'Favourite Yellow.svg'
                    : 'Favourite White.svg'
                    }`}
                  alt="Sports Icon"
                />
                <Typography
                  className={`${IsFavouritePage && classes.activeLink}`}
                >
                  {t('SUBHEADER.FAVOURITE')}
                </Typography>
              </Button>
            </Grid>
          )}
          {/* {isMobile && (
      <Grid className={classes.sportbtnWrap}>
        <Button
          onClick={getRecentGames}
          className={classes.sportbtn}
        >
           <img
                      className={classes.countryImg}
                      src="\images\sportsbook\clock-outline.svg"
                      alt="Sports Icon"
                    />
          <Typography>Recent Games</Typography>
        </Button>
      </Grid>
    )} */}
          {/* {isMobile && (
      <Grid className={classes.sportbtnWrap}>
        <Button
          onClick={() => {
            if (token) {
              navigate("/account/casino-bet-history");
            } else {
              openErrorToaster({ message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE') });
            }
          }}
          className={classes.sportbtn}
        >
          <img
            src={`/images/sportsbook/${'My Bets Yellow.svg'}`}
            alt="Sports Icon"
          />
          <Typography>{t('SUBHEADER.MYBETS')}</Typography>
        </Button>
      </Grid>
    )} */}

          {isMobile && (
            <Grid className={classes.sportbtnWrap}>
              <Button
                // onClick={() => {
                //   if (token) {
                //     navigate("/account/casino-bet-history");
                //   } else {
                //     openErrorToaster({ message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE') });
                //   }
                // }}
                className={`${classes.sportbtn} ${classes.liveGames}`}
              >

                <LiveTvIcon />
                <Typography>Live Casino</Typography>
              </Button>
            </Grid>
          )}

          {isMobile && (
            <Grid className={classes.sportbtnWrap}>
              <Button
                // onClick={() => {
                //   if (token) {
                //     navigate("/account/casino-bet-history");
                //   } else {
                //     openErrorToaster({ message: t('SUBHEADER.PLEASE_LOGIN_TO_CONTINUE') });
                //   }
                // }}
                className={`${classes.sportbtn} ${classes.liveGames}`}
              >
                <GamesIcon />
                <Typography>Game Shows</Typography>
              </Button>
            </Grid>
          )}
        </Grid>
      )}







    </>

  );
};

export default React.memo(GamesBar);
