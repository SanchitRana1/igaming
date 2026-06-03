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
  getProvidersGamesListStart,
  resetGames,
} from '../../../../../redux-saga/casino/allGames/allGames.redux';
// import { getUserWalletsStart } from '../../../../../redux-saga/user/user.redux';
import { RESTRICTED_PROVIDERS } from '../GamesTabContent/constant';
import GameDetailsSection from '../../../../../components/Common_Sections/GameDetailsSection';
import useLandingHooks from '../../../../Home/hooks/useLandingHooks';
import GamesSliderSection from '../../../../../components/Common_Sections/GamesSliderSection';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '../../../../../utils/constants';
// import BetsTableSection from '../../../BetsTableSection';
import CustomButton from '../../../../../components/Common_UI/CustomButton/CustomButton';
import CurrencyDropdown from '../../../../../components/Common_Sections/DepositModalSection/components/child-components/CurrencyDropdown';
import { GameContainerWrapper, GamePlayModalWrapper } from './style';
import SoftswissControlBar from './SoftswissControlBar';
import useWalletHooks from '../../../../../components/layout/Header/hooks/useHeaderWallet';
import i18n from '../../../../../translation';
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
  const { t } = useTranslation();
  const { handleFavouriteGame, onGamePlayRedirect, isLoggedIn } = useLandingHooks(t);
  const { gameId, subCategoryId, provider } = useParams();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  // const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));

  const { loading, error, gameData } = useSelector((state) => state.casino.launchGame);
  const { userData: userInfo, activeWallet } = useSelector((state) => state.user);

  const iframeRef = useRef();
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeHeigth, setIframeHeigth] = useState('calc(90vh)');

  const { casinoGames, categoriesGames, casinoGameEdge, addToFavGamesLoading } = useSelector(
    (state) => state.casino.allGames
  );
  const [nowPlayingGame, setNowPlayingGame] = useState(null);
  const gameSubCategoryId = useMemo(() => Number(nowPlayingGame?.[0]?.gameSubCategoryId), [nowPlayingGame]);
  const { filteredWallets, handleCurrencyItem } = useWalletHooks();
  const [currencyOptions, setCurrencyOptions] = useState();
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isFavouriteGame, setIsFavouriteGame] = useState(false);
  const [favouriteTogglePending, setFavouriteTogglePending] = useState(false);
  const [modeSwitchPending, setModeSwitchPending] = useState(false);
  const [hasGameLaunched, setHasGameLaunched] = useState(false);
  const isSoftswissProvider = provider === 'softswiss';
  const modeSwitchDisabled = modeSwitchPending || loading;
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const isDemoBlocked = useMemo(() => {
    const blockedIds = environment === 'production' ? [57, 73] : environment === 'staging' ? [57, 56] : [57];
    return blockedIds.includes(gameSubCategoryId);
  }, [environment, gameSubCategoryId]);

  useEffect(() => {
    const element = document.getElementById('game-container');
    element.scrollIntoView({ block: 'start', behavior: 'smooth', inline: 'start' });
    return () => {
      dispatch(resetLaunchGameData());
      dispatch(resetGames());
    };
  }, []);

  const liveGameProviders = ['pgsoft', 'evolution', 'pragmaticplaylive', 'bingo', 'slotmill'];

  const demoProvider = useMemo(() => {
    const providerName = nowPlayingGame?.[0]?.CasinoProvider?.name?.en?.toLowerCase();
    return !liveGameProviders?.includes(providerName);
  }, [nowPlayingGame]);
  const showDemoButton = useMemo(() => demoProvider && !isDemoBlocked, [demoProvider, isDemoBlocked]);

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
    if (categoriesGames?.length === 0) {
      dispatch(getProvidersGamesListStart({ gameId: Number(gameId) }));
    }
    if (nowPlayingGame && nowPlayingGame?.[0]?.CasinoProvider?.name?.en === 'betskiOriginals') {
      dispatch(
        getMiniGamesEdgeStart({
          gameProviderId: nowPlayingGame?.[0]?.providerGameId,
        })
      );
    }
  }, [userInfo?.id, dispatch, casinoGames?.count, gameId]);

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
          let currentGame = subcategory?.CasinoGames.filter((game) => game?.casinoGameId === Number(gameId));
          if (currentGame?.length === 0)
            currentGame = categoriesGames?.CasinoGames?.filter((game) => game?.casinoGameId === Number(gameId));
          setNowPlayingGame(currentGame);
          return {
            ...subcategory,
            name: {
              en:
                provider === 'betskiOriginals'
                  ? t('moreFrom', { subcategory: subcategory?.name?.[i18n?.language] || subcategory?.name?.en })
                  : t('recommended'),
            },
            subCategory: subcategory?.name,
            icon,
            CasinoGames: (subcategory?.CasinoGames || []).filter((game) => game?.casinoGameId !== Number(gameId)),
          };
        }) || [],
    [casinoGames?.rows, categoryIcons, gameId]
  );

  // const BetskiOriginalGames = useMemo(
  //   () =>
  //     [categoriesGames]
  //       // ?.filter((item) => Number(subCategoryId) === item?.gameSubCategoryId)
  //       ?.map((subcategory) => {
  //         const icon = subcategory?.imageUrl ? (
  //           <Box
  //             component="img"
  //             src={subcategory?.imageUrl}
  //             alt="subcategory-icon"
  //             sx={{ maxWidth: '100%', height: 'auto' }}
  //           />
  //         ) : (
  //           categoryIcons[subcategory?.gameCategoryId]
  //         );
  //         // console.log('subcategory', subcategory);
  //         setNowPlayingGame(subcategory?.CasinoGames?.filter((game) => game?.casinoGameId === Number(gameId)));
  //         return {
  //           ...subcategory,
  //           name: {
  //             en:
  //               provider === 'betskiOriginals'
  //                 ? t('moreFrom', { subcategory: subcategory?.name?.[i18n?.language] || subcategory?.name?.en })
  //                 : t('recommended'),
  //           },
  //           subCategory: subcategory?.name,
  //           icon,
  //           CasinoGames: (subcategory?.CasinoGames || []).filter((game) => game?.casinoGameId !== Number(gameId)),
  //         };
  //       }) || [],
  //   [categoriesGames?.casinoGames, categoryIcons, gameId]
  // );

  const resolveLaunchWallet = () => {
    if (activeWallet?.Currency?.code) {
      return activeWallet;
    }
    if (filteredWallets?.length) {
      return filteredWallets[0];
    }
    return null;
  };

  const initGame = (mode) => {
    setShowConfirm(false);
    setIsDemoMode(Boolean(mode));
    const launchWallet = resolveLaunchWallet();
    if (!launchWallet?.Currency?.code) {
      openErrorToaster({ message: t('selectCurrencyFirst', { defaultValue: 'Please select a currency' }) });
      return false;
    }
    setIframeLoaded(false);
    if (provider === 'betskiOriginals') {
      dispatch(
        launchGameStart({
          currencyId: launchWallet?.Currency?.id || '1',
          currencyCode: launchWallet?.Currency?.code === 'BONUS' ? 'USD' : launchWallet?.Currency?.code,
          isDemo: mode || false,
          gameId: Number(gameId),
          selectedWalletCode: launchWallet?.Currency?.code,
        })
      );
    } else {
      dispatch(
        launchGameStart({
          currencyId: launchWallet?.Currency?.id || '1',
          currencyCode: 'USD',
          isDemo: mode || false,
          gameId: Number(gameId),
          selectedWalletCode: launchWallet?.Currency?.code,
          slot: gameSubCategoryId === 54,
        })
      );
    }
    return true;
  };

  useEffect(() => {
    if (userInfo?.Wallet?.limit?.daily_bet_limit > userInfo?.Wallet?.limit?.total_todays_place_bet) {
      openErrorToaster({ message: t('todaysBetLimitExceeded') });
      navigate(-1);
    }
  }, [userInfo, activeWallet]);

  useEffect(() => {
    // const isBonusCurrencyRestricted = activeWallet?.Currency?.code === 'BONUS' && environment === 'production';
    const isBonusCurrencyRestricted = false;
    if (gameId && (activeWallet?.Currency?.code === 'FREE_BET' || isBonusCurrencyRestricted)) {
      openErrorToaster({
        message: isBonusCurrencyRestricted ? t('bonusCurrencyUnavailable') : t('InvalidCurrency'),
      });
      navigate(-1);
      return;
    }
    if (gameId && RESTRICTED_PROVIDERS.includes(provider)) {
      // allow minigames with 0 balance
      if (activeWallet?.totalAmount < 0 && activeWallet?.amount < 0) {
        openErrorToaster({ message: t('insufficientBalance') });
        // navigate(-1);
      } else {
        initGame(false);
      }
    } else {
      setShowConfirm(true);
    }
    // return () => dispatch(resetLaunchUrlData())
  }, [activeWallet?.Currency?.code, gameId, provider]);

  const hasSufficientBalance = () => {
    const wallet = activeWallet || filteredWallets?.[0];
    if (!wallet) return false;
    return (wallet?.totalAmount ?? wallet?.amount ?? 0) > 0;
  };

  const handleGamePlay = (mode) => {
    if (gameId && !mode && !hasSufficientBalance() && gameSubCategoryId !== 54) {
      openErrorToaster({ message: t('insufficientBalance') });
      setShowConfirm(true);
      return;
    }
    const didInit = initGame(mode);
    if (didInit) {
      setModeSwitchPending(true);
    }
  };

  const handleFavouriteToggle = () => {
    if (!nowPlayingGame?.[0] || addToFavGamesLoading) return;
    if (!isLoggedIn) {
      openErrorToaster({ message: t('loginFirstFavourite') });
      return;
    }
    handleFavouriteGame(nowPlayingGame?.[0]);
    setIsFavouriteGame((prev) => !prev);
    setFavouriteTogglePending(true);
  };

  const handleModeToggle = (mode) => {
    if (modeSwitchDisabled && hasGameLaunched) return;
    const isDemoSelected = mode === 'demo';
    if (isDemoSelected && !demoProvider) return;
    if (isDemoMode === isDemoSelected && hasGameLaunched) return;
    handleGamePlay(isDemoSelected);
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
    if (nowPlayingGame?.[0]) {
      const favouriteFlag = nowPlayingGame?.[0]?.favorite?.some((favItem) => favItem?.favStatus) || false;
      if (!favouriteTogglePending) {
        setIsFavouriteGame(Boolean(favouriteFlag));
      }
    } else {
      setIsFavouriteGame(false);
    }
  }, [nowPlayingGame, favouriteTogglePending]);

  useEffect(() => {
    if (!loading) {
      setModeSwitchPending(false);
    }
  }, [loading]);

  useEffect(() => {
    if (!addToFavGamesLoading && favouriteTogglePending) {
      setFavouriteTogglePending(false);
    }
  }, [addToFavGamesLoading, favouriteTogglePending]);

  useEffect(() => {
    if (gameData?.launch_url) {
      setHasGameLaunched(true);
    }
  }, [gameData?.launch_url]);

  useEffect(() => {
    let timer;
    if (provider !== 'betskiOriginals' && gameData?.launch_url) {
      const initLauncher = () => {
        if (!gameData?.launch_url) return;
        if (!window.GameLauncher) return;

        const element = document.getElementById('game-container-id');
        if (!element) return;
        element.innerHTML = '';

        const launcher = new window.GameLauncher('game-container-id');
        const cacheBustedUrl = `${gameData?.launch_url}${gameData?.launch_url.includes('?') ? '&' : '?'}ts=${Date.now()}`;
        launcher.run({ ...gameData, launch_url: cacheBustedUrl });
      };
      timer = setTimeout(initLauncher, 50);
    }

    return () => clearTimeout(timer);
  }, [gameData?.launch_url, provider]);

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
          setIframeHeigth('100dvh');
        } else if (!isMobile && deviceHeight > 800) {
          setIframeHeigth('calc(100dvh - 5.625rem)');
        }
      }
    };

    if (provider === 'betskiOriginals' && !isFullScreen) {
      window.addEventListener('message', handleMessage);
    } else {
      element.style.minHeight = 'calc(100dvh - 8.125rem)';
      setIframeHeigth('100%');
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [provider, isFullScreen]);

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
        <Box
          key={`softSwiss-${gameId}-${isDemoMode ? 'demo' : 'real'}`}
          className="iframe-container"
          id="game-container-id"
          ref={iframeRef}
        >
          {!gameData?.launch_url && error ? (
            <Typography style={{ textAlign: 'center', color: 'primary', fontWeight: '700' }}>
              {error || t('thisGameUnavailable')}
            </Typography>
          ) : (
            provider === 'betskiOriginals' && (
              <iframe
                key={`betskiOriginals-${gameId}-${isDemoMode ? 'demo' : 'real'}`}
                src={gameData?.launch_url}
                title={t('casino')}
                width="100%"
                style={{
                  display: iframeLoaded ? 'block' : 'none',
                  border: 'none',
                  height: provider === 'betskiOriginals' && !isFullScreen ? iframeHeigth : '100%',
                }}
                onLoad={() => setIframeLoaded(true)}
              />
            )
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
                navigate(-1, { replace: true });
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
          dialogTitleContent={t('gamePlay')}
        >
          <GamePlayModalWrapper className="game-play-modal-wrapper">
            <Box className="text-box">
              <Typography variant="h6" className="title-text">
                {t('selectGamePlayMode')}
              </Typography>
            </Box>

            <Grid container spacing={1}>
              <Grid item us={12}>
                <Box className="currency-dropdown-box">
                  <Typography component="label" className="label-text">
                    {t('balanceIn')}
                  </Typography>
                  <CurrencyDropdown
                    buttonType="tertiary"
                    menuItems={
                      provider === 'softswiss'
                        ? currencyOptions?.filter((item) => item.value === 'USD')
                        : currencyOptions
                    }
                    defaultSelected={
                      provider === 'softswiss'
                        ? currencyOptions?.find((item) => item.value === 'USD')
                        : currencyOptions?.find((item) => item.value === activeWallet?.Currency?.code)
                    }
                    onSelect={(option) => {
                      handleCurrencyItem(option);
                    }}
                    // showAmount
                  />
                </Box>
              </Grid>

              {showDemoButton && (
                <Grid item us={6}>
                  <CustomButton buttonType="primary" fullWidth onClick={() => handleGamePlay(true)}>
                    {t('demo')}
                  </CustomButton>
                </Grid>
              )}

              <Grid item us={showDemoButton ? 6 : 12}>
                <CustomButton buttonType="secondary" fullWidth onClick={() => handleGamePlay(false)}>
                  {t('real')}
                </CustomButton>
              </Grid>
            </Grid>
          </GamePlayModalWrapper>
        </CustomModalDialog>
      </Box>

      {isSoftswissProvider && (
        <SoftswissControlBar
          t={t}
          isFavouriteGame={isFavouriteGame}
          onFavouriteToggle={handleFavouriteToggle}
          addToFavGamesLoading={addToFavGamesLoading}
          onModeToggle={handleModeToggle}
          isDemoMode={isDemoMode}
          demoProvider={demoProvider}
          onFullscreen={fullScreenHandler}
          hasGame={Boolean(nowPlayingGame?.[0])}
          modeToggleDisabled={modeSwitchDisabled}
        />
      )}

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

      {/* <BetsTableSection /> */}
    </GameContainerWrapper>
  );
};

export default GameContainer;
