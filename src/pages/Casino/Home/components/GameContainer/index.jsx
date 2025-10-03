import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Grid, Typography } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import FullscreenIcon from '@assets/icons/Fullscreen';
import CloseXIcon from '@assets/icons/Close-X';
import categoryIcons from '@page/ViewAll/constant';
import CustomModalDialog from '../../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import { launchGameStart, resetLaunchGameData } from '../../../../../redux-saga/casino/launchGame/launchGame.redux';
import { openErrorToaster } from '../../../../../network/interceptors/handlers/toaster.helpers';
import CustomButtonIcon from '../../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import SBLoader from '../../../../../components/layout/Loader-logo/SBLoader';
import {
  getCasinoGamesStart,
  getMiniGamesEdgeStart,
  resetGames,
} from '../../../../../redux-saga/casino/allGames/allGames.redux';
// import { getUserWalletsStart } from '../../../../../redux-saga/user/user.redux';
import { RESTRICTED_PROVIDERS } from '../GamesTabContent/constant';
import GameDetailsSection from '../../../../../components/Common_Sections/GameDetailsSection';
import useLandingHooks from '../../../../Home/hooks/useLandingHooks';
import GamesSliderSection from '../../../../../components/Common_Sections/GamesSliderSection';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../../../utils/constants';
import BetsTableSection from '../../../BetsTableSection';
import CustomButton from '../../../../../components/Common_UI/CustomButton/CustomButton';
import CurrencyDropdown from '../../../../../components/Common_Sections/DepositModalSection/components/child-components/CurrencyDropdown';
import { GameContainerWrapper, GamePlayModalWrapper } from './style';
import useWalletHooks from '../../../../../components/layout/Header/hooks/useHeaderWallet';

// const currencyOptions = [
//   {
//     value: 'usd',
//     label: 'USD',
//     icon: '/assets/images/stock-images/dollar-yellow.svg',
//   },

const GameContainer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //   const location = useLocation();
  // const theme = useTheme();
  const { handleFavouriteGame, onGamePlayRedirect, isLoggedIn } = useLandingHooks();
  const { gameId, subCategoryId } = useParams();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  // const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));

  const { t } = useTranslation();
  const { loading, error, gameData } = useSelector((state) => state.casino.launchGame);
  const { userData: userInfo, activeWallet } = useSelector((state) => state.user);

  const iframeRef = useRef();
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeHeigth, setIframeHeigth] = useState('calc(90vh)');

  const { casinoGames, casinoGameEdge } = useSelector((state) => state.casino.allGames);
  const [nowPlayingGame, setNowPlayingGame] = useState(null);
  const { filteredWallets, handleCurrencyItem } = useWalletHooks();
  const [currencyOptions, setCurrencyOptions] = useState();

  useEffect(() => {
    const element = document.getElementById('game-container');
    element.scrollIntoView({ block: 'start', behavior: 'smooth', inline: 'start' });
    return () => {
      dispatch(resetLaunchGameData());
      dispatch(resetGames());
    };
  }, []);

  useEffect(() => {
    if (filteredWallets?.length) {
      const currencies = filteredWallets.map((item) => ({
        ...item,
        value: item?.Currency?.code,
        label: item?.Currency?.code,
        icon: item?.Currency?.symbol || '/assets/images/stock-images/dollar-yellow.svg',
        amount: item?.amount,
      }));
      setCurrencyOptions(currencies);
    }
  }, [filteredWallets]);
  useEffect(() => {
    if (!casinoGames) {
      dispatch(
        getCasinoGamesStart({
          userId: userInfo?.id,
          pageNo: 1,
          limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
        })
      );
    }
    if (nowPlayingGame && nowPlayingGame?.[0]?.CasinoProvider?.name?.en === 'betskiOriginals') {
      dispatch(
        getMiniGamesEdgeStart({
          gameProviderId: nowPlayingGame?.[0]?.providerGameId,
        })
      );
    }
  }, [userInfo?.id, dispatch, casinoGames?.count]);

  const BetskiOriginalGames = useMemo(
    () =>
      casinoGames?.rows
        ?.filter((item) => Number(subCategoryId) === item?.gameSubCategoryId)
        ?.map((subcategory) => {
          const icon = subcategory?.imageUrl ? (
            <Box
              component="img"
              src={subcategory?.imageUrl}
              alt="subcategory-icon"
              sx={{ maxWidth: '100%', height: 'auto' }}
            />
          ) : (
            categoryIcons[subcategory?.gameCategoryId]
          );

          setNowPlayingGame(subcategory?.CasinoGames.filter((game) => game?.casinoGameId === Number(gameId)));
          return {
            ...subcategory,
            name: { en: Number(subCategoryId) === 53 ? `More from ${subcategory?.name?.en}` : 'Recommended' },
            subCategory: subcategory?.name,
            icon,
            CasinoGames: (subcategory?.CasinoGames || []).filter((game) => game?.casinoGameId !== Number(gameId)),
          };
        }) || [],
    [casinoGames?.rows, categoryIcons, gameId]
  );

  const initGame = (mode) => {
    setShowConfirm(false);
    if (activeWallet?.Currency?.code) {
      setIframeLoaded(false);
      if (subCategoryId === '53') {
        dispatch(
          launchGameStart({
            currencyId: activeWallet?.Currency?.id || '1',
            currencyCode: activeWallet?.Currency?.code,
            isDemo: mode || false,
            gameId: Number(gameId),
          })
        );
      } else
        dispatch(
          launchGameStart({
            currencyId: activeWallet?.Currency?.id || '1',
            currencyCode: 'USD',
            isDemo: mode || false,
            gameId: Number(gameId),
            selectedWalletCode: activeWallet?.Currency?.code,
          })
        );
    }
  };

  useEffect(() => {
    if (userInfo?.Wallet?.limit?.daily_bet_limit > userInfo?.Wallet?.limit?.total_todays_place_bet) {
      openErrorToaster({ message: 'Todays bet limit is exceeded' });
      navigate(-1);
    }
  }, [userInfo, activeWallet]);

  useEffect(() => {
    if (gameId && RESTRICTED_PROVIDERS.includes(Number(subCategoryId) || 0)) {
      if (activeWallet?.totalAmount <= 0 && activeWallet?.amount <= 0) {
        openErrorToaster({ message: 'Insufficient balance' });
        navigate(-1);
      } else {
        initGame(false);
      }
    } else {
      setShowConfirm(true);
    }
    // return () => dispatch(resetLaunchUrlData())
  }, [activeWallet?.Currency?.code, gameId, subCategoryId]);

  const handleGamePlay = (mode) => {
    if (gameId && activeWallet?.totalAmount <= 0 && activeWallet?.amount <= 0 && !mode) {
      openErrorToaster({ message: 'Insufficient balance' });
      setShowConfirm(true);
      return;
    }
    initGame(mode);
  };

  //   useEffect(() => () => dispatch(resetInitGameData()), [location?.state]);

  const fullScreenHandler = () => {
    if (iframeRef.current.requestFullscreen) {
      iframeRef.current.requestFullscreen();
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (document.fullscreenElement === iframeRef.current) {
        setIsFullScreen(true);
      } else {
        setIsFullScreen(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // useEffect(() => {
  //   window.addEventListener('message', (event) => {
  //     const { eventName, data } = event.data || {};
  //     if (eventName === 'GAME_CONTAINER_HEIGHT') {
  //       setIframeHeigth(data?.gameContainerHeight);
  //     }
  //   });
  // }, []);

  useEffect(() => {
    if (subCategoryId === '54' && currencyOptions?.length) {
      const usdWallet = currencyOptions.find((item) => item.value === 'USD');
      if (usdWallet) {
        handleCurrencyItem(usdWallet); // force update active wallet
      }
    }
  }, [subCategoryId, currencyOptions]);

  useEffect(() => {
    const element = document.getElementById('game-container');

    const handleMessage = (event) => {
      const { eventName, data } = event.data || {};

      if (eventName === 'GAME_CONTAINER_HEIGHT') {
        const isMobile = window.innerWidth <= 1024;
        const deviceHeight = window.innerHeight;
        const gameContainerHeight = Number(data?.gameContainerHeight);
        const height = (gameContainerHeight && gameContainerHeight < 200 ? 700 : gameContainerHeight || 700) + 2;
        if (isMobile) {
          setIframeHeigth(`${height}px`);
        }
        if (!isMobile && deviceHeight < 800) {
          setIframeHeigth('100vh');
        } else if (!isMobile && deviceHeight > 800) {
          setIframeHeigth('calc(100vh - 90px)');
        }
      }
    };

    if (subCategoryId === '53' && !isFullScreen) {
      window.addEventListener('message', handleMessage);
    } else {
      element.style.minHeight = 'calc(100vh - 130px)';
      setIframeHeigth('100%');
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [subCategoryId, isFullScreen]);

  //   useEffect(() => {
  //     if (insufficientBalance) {
  //       openErrorToaster({ message: 'Insufficient Balance' })
  //     }
  //   }, [insufficientBalance])

  //   if (insufficientBalance) {
  //     return (
  //       <div className="game-container" id='game-container'>
  //         <div className="iframe-container" ref={iframeRef}>
  //           <Typography style={{ textAlign: 'center', color: 'primary', fontWeight: '700' }}>
  //             You do not have sufficient balance
  //           </Typography>
  //         </div>
  //       </div>
  //     )
  //   }
  return (
    <GameContainerWrapper className="game-container-wrapper">
      <Box className="game-container" id="game-container">
        {loading ||
          (!iframeLoaded && (
            <Box className="game-loader">
              <SBLoader />
            </Box>
          ))}
        <Box className="iframe-container" ref={iframeRef}>
          {!gameData?.launch_url && error ? (
            <Typography style={{ textAlign: 'center', color: 'primary', fontWeight: '700' }}>
              {error || 'This game is currently unavailable'}
            </Typography>
          ) : (
            <iframe
              src={gameData?.launch_url}
              title={t('casino')}
              width="100%"
              style={{
                display: iframeLoaded ? 'block' : 'none',
                border: 'none',
                height: subCategoryId === '53' && !isFullScreen ? iframeHeigth : '100%',
              }}
              onLoad={() => setIframeLoaded(true)}
            />
          )}
        </Box>
        {!error && (
          <Box className="game-action-container">
            <CustomButtonIcon className="close-btn" onClick={fullScreenHandler}>
              <FullscreenIcon />
            </CustomButtonIcon>
            <CustomButtonIcon
              className="close-btn"
              onClick={() => {
                // dispatch(getUserWalletsStart());
                navigate('/casino', { replace: true });
              }}
            >
              <CloseXIcon />
            </CustomButtonIcon>
          </Box>
        )}

        <CustomModalDialog
          open={showConfirm}
          onClose={() => {
            navigate(-1, { replace: true });
          }}
          fullWidth
          maxWidth="xs"
          dialogTitleContent="Game Play"
        >
          <GamePlayModalWrapper className="game-play-modal-wrapper">
            <Box className="text-box">
              <Typography variant="h6" className="title-text">
                Please select a game play mode!
              </Typography>
            </Box>

            <Grid container spacing={1}>
              <Grid item us={12}>
                <Box className="currency-dropdown-box">
                  <Typography component="label" className="label-text">
                    {t('Balance In')}
                  </Typography>
                  <CurrencyDropdown
                    buttonType="tertiary"
                    menuItems={
                      subCategoryId === '54' ? currencyOptions?.filter((item) => item.value === 'USD') : currencyOptions
                    }
                    defaultSelected={
                      subCategoryId === '54'
                        ? currencyOptions?.find((item) => item.value === 'USD')
                        : currencyOptions?.find((item) => item.value === activeWallet?.Currency?.code)
                    }
                    onSelect={(option) => {
                      handleCurrencyItem(option);
                    }}
                    showAmount
                  />
                </Box>
              </Grid>

              <Grid item us={6}>
                <CustomButton buttonType="primary" fullWidth onClick={() => handleGamePlay(true)}>
                  Demo
                </CustomButton>
              </Grid>

              <Grid item us={6}>
                <CustomButton buttonType="secondary" fullWidth onClick={() => handleGamePlay(false)}>
                  Real
                </CustomButton>
              </Grid>
            </Grid>
          </GamePlayModalWrapper>
        </CustomModalDialog>
      </Box>

      <GameDetailsSection nowPlayingGame={nowPlayingGame?.[0]} casinoGameEdge={casinoGameEdge} />

      {/* Betski Originals */}
      <GamesSliderSection
        key={BetskiOriginalGames?.[0]}
        games={BetskiOriginalGames?.[0]}
        categoryId={Number(BetskiOriginalGames?.[0]?.gameCategoryId)}
        handleFavouriteGame={handleFavouriteGame}
        onGamePlayRedirect={onGamePlayRedirect}
        isLoggedIn={isLoggedIn}
      />

      <BetsTableSection />
    </GameContainerWrapper>
  );
};

export default GameContainer;
