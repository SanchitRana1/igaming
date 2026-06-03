/* eslint-disable consistent-return */
import { useCallback, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setModalContent, setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import categoryIcons from '@page/ViewAll/constant';
import { filterByValue } from '../../../helpers/helper';
import { addToFavGamesStart } from '../../../redux-saga/casino/allGames/allGames.redux';
import { openErrorToaster } from '../../../network/interceptors/handlers/toaster.helpers';

// const useLandingHooks = (t) => {
const useLandingHooks = (t, setOpenDepositModal) => {
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { banners, loading } = useSelector((state) => state.banner);
  const homeBanner = filterByValue(banners, 'Home');
  const homeBottomBanner = filterByValue(banners, 'HomeBottom');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loginData: userInfo } = useSelector((state) => state.auth);
  const { casinoGames } = useSelector((state) => state.casino.allGames);
  const { activeWallet } = useSelector((state) => state.user);

  const toasterLock = useRef(false);
  const formattedGames = useMemo(
    () =>
      casinoGames?.rows
        ?.filter(
          (item) =>
            [53, 56].includes(item.gameSubCategoryId) || ['Betski Originals', 'Live Casino'].includes(item?.name?.en)
        )
        ?.map((game) => ({
          ...game,
          subCategory: game?.name,
          icon: game?.imageUrl ? (
            <Box
              component="img"
              src={game?.imageUrl}
              alt="subcategory-icon"
              sx={{ maxWidth: '100%', height: 'auto' }}
            />
          ) : (
            categoryIcons[game?.gameCategoryId]
          ),
        })) || [],
    [casinoGames?.rows, categoryIcons]
  );

  const openSignUpPopup = () => {
    dispatch(setModalContent('Register'));
    dispatch(setOpenAuthPopup(true));
  };

  const handleRedirectUrl = (url) => {
    const normalizedUrl = url?.toLowerCase();

    if (normalizedUrl === 'welcome') {
      setOpenDepositModal(true);
      return;
    }
    if (normalizedUrl && normalizedUrl !== 'signup') {
      navigate(url);
      return;
    }
    openSignUpPopup();
    // if (url && url !== 'signup') {
    //   navigate(url);
    // }
    //  else {
    //   openSignUpPopup();
    // }
  };

  // Handle adding to favorites
  const handleFavouriteGame = useCallback(
    (game) => {
      if (!isLoggedIn) {
        return openErrorToaster({ message: t('loginFirst') });
      }

      dispatch(
        addToFavGamesStart({
          casinoGameId: game?.casinoGameId,
          userId: userInfo?.id,
        })
      );
      // return;
    },
    [isLoggedIn, dispatch, userInfo?.id, t]
  );

  // Handle game play navigation
  const onGamePlayRedirect = useCallback(
    (game) => {
      // const isBonusCurrencyRestricted = activeWallet?.Currency?.code === 'BONUS' && environment === 'production';
      const isBonusCurrencyRestricted = false;
      if (isLoggedIn) {
        if (game?.casinoGameId && (activeWallet?.Currency?.code === 'FREE_BET' || isBonusCurrencyRestricted)) {
          openErrorToaster({
            message: isBonusCurrencyRestricted ? t('bonusCurrencyUnavailable') : t('InvalidCurrency'),
          });
          return;
        }
        navigate(
          `/casino/play-game/${game?.GameAggregator?.name?.en}/${game?.gameSubCategoryId}/${game?.casinoGameId}`
        );
      } else {
        if (toasterLock.current) {
          return;
        }
        toasterLock.current = true;
        openErrorToaster({ message: t('loginFirstPlay') });
        setTimeout(() => {
          toasterLock.current = false;
        }, 2000);
      }
    },
    [activeWallet, isLoggedIn, navigate, t, environment]
  );

  return {
    openSignUpPopup,
    isLoggedIn,
    homeBanner,
    handleRedirectUrl,
    homeBottomBanner,
    homeGames: formattedGames,
    handleFavouriteGame,
    onGamePlayRedirect,
    loading,
  };
};

export default useLandingHooks;
