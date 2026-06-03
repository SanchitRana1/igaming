/* eslint-disable consistent-return */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '@utils/constants';
import notify from '@helpers/notify.helpers';
import { toggleLoginModal } from '@reduxSaga/UI/UI.redux';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
import {
  addOrRemoveGameStart,
  getFavGamesStart,
  resetFavGames,
} from '../../../redux-saga/casino/favorite/favorite.redux';
import i18n from '../../../translation';

const useFetchGames = (t) => {
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const { categoryId = '', subCategoryId = '' } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, favGames, loadMoreLoading, count, totalCount } = useSelector((state) => state.casino.favorite);
  const { providerList } = useSelector((state) => state.casino.allGames);
  const langCode = i18n.language || 'en';

  const { loginData: userInfo, isLoggedIn, userData, walletAmount } = useSelector((state) => state.auth);
  const [searchVal, setSearchVal] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const page = useRef(0);
  const { activeWallet } = useSelector((state) => state.user);

  // const Providers = [
  //   { value: 'all', title: 'All' },
  //   ...Object.values(
  //     favGames?.reduce((acc, item) => {
  //       const id = item?.CasinoGame?.casinoProviderId;
  //       if (!acc[id]) {
  //         acc[id] = {
  //           value: id,
  //           title: item?.CasinoGame?.CasinoProvider?.name?.en,
  //         };
  //       }
  //       return acc;
  //     }, {})
  //   ),
  // ];

  const Providers = [
    { value: 'all', title: t('all') }, // Default "All" option
    ...Object.values(
      providerList?.reduce((acc, item) => {
        acc[item.casinoProviderId] = {
          value: item.casinoProviderId,
          title: item?.title || item?.name?.[langCode] || item?.name?.en,
        };
        return acc;
      }, {}) || []
    ),
  ];

  const handleFavouriteGame = useCallback(
    (game) => {
      if (!isLoggedIn) {
        return openErrorToaster({ message: t('loginFirst') });
      }

      dispatch(
        addOrRemoveGameStart({
          casinoGameId: game?.casinoGameId,
          userId: userInfo?.id,
        })
      );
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
          `/casino/play-game/${game?.CasinoGame?.GameAggregator?.name?.en}/${game?.CasinoGame?.gameSubCategoryId}/${game?.casinoGameId}`
        );
      } else {
        openErrorToaster({ message: t('loginFirstPlay') });
      }
    },
    [isLoggedIn, navigate, t, activeWallet, environment]
  );

  // Fetch games based on filters and search
  // eslint-disable-next-line default-param-last
  const loadMoreGames = (isNewSearch = false, providerFilterEnabled) => {
    if (!isNewSearch && count !== 0 && count >= totalCount) return;

    if (isNewSearch) {
      page.current = 1;
      dispatch(resetFavGames());
    } else if (selectedProvider?.value && !providerFilterEnabled) {
      page.current = 1;
      dispatch(resetFavGames());
    } else {
      page.current += 1;
    }

    const resObject = {
      categoriesGames: true,
      initialLoading: page.current === 1,
      // category: categoryId ? [parseInt(categoryId, 10)] : [],
      providerId: selectedProvider?.value === 'all' ? '' : selectedProvider?.value,
      limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
      pageNo: page.current,
      loadMoreGames: page.current !== 1,
      search: debouncedSearch,
    };

    dispatch(getFavGamesStart(resObject));
  };

  const handleLoadMore = () => {
    if (selectedProvider?.value) {
      loadMoreGames(false, true);
    } else loadMoreGames(false);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchVal]);

  useEffect(() => {
    if (debouncedSearch !== null && selectedProvider?.value !== null) {
      loadMoreGames(true);
    } else if (debouncedSearch !== null) {
      loadMoreGames(true);
    } else if (selectedProvider?.value) {
      loadMoreGames(true);
    }
  }, [dispatch, debouncedSearch, selectedProvider]);

  // Handle initial fetch when category/subcategory changes
  useEffect(() => {
    dispatch(resetFavGames());
    page.current = 0;
    loadMoreGames(false);

    return () => {
      dispatch(resetFavGames());
    };
  }, [dispatch, categoryId, subCategoryId, dispatch, userData]);

  // Game navigation handler
  const navigateToGame = (gameId, isDemo) => {
    if (!userData && !isDemo) {
      dispatch(toggleLoginModal());
      return;
    }
    if (Number(walletAmount) === 0) {
      notify('ERROR', t('COMMON.INSUFFICIENT_BALANCE'));
      return;
    }
    navigate(`/game/${isDemo ? 'demo' : 'play'}/${gameId}`);
  };

  return {
    favGames,
    loading,
    loadMoreLoading,
    page,
    totalCount,
    count,
    searchVal,
    Providers,
    categoryId,
    isLoggedIn,
    setSearchVal,
    navigateToGame,
    handleFavouriteGame,
    onGamePlayRedirect,
    handleLoadMore,
    selectedProvider,
    setSelectedProvider,
  };
};

export default useFetchGames;
