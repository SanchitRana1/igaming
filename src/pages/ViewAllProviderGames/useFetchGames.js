/* eslint-disable consistent-return */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '@utils/constants';
import {
  // getAllGamesStart,
  resetGames,
  addToFavGamesStart,
  getProvidersGamesListStart,
} from '@reduxSaga/casino/allGames/allGames.redux';
import notify from '@helpers/notify.helpers';
import { toggleLoginModal } from '@reduxSaga/UI/UI.redux';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';
// import { PROVIDERS_LIST } from '../../components/Common_Sections/ProvidersSliderSection/constant';

const useFetchGames = (t, langCode) => {
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const { providerId = '', providerName = '' } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, categoriesGames, loadMoreLoading, totalCount, count } = useSelector(
    (state) => state.casino.allGames
  );
  const { loginData: userInfo, isLoggedIn, userData, walletAmount } = useSelector((state) => state.auth);
  const [searchVal, setSearchVal] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const page = useRef(0);
  const { activeWallet } = useSelector((state) => state.user);
  const { providerList } = useSelector((state) => state.casino.allGames);
  const currentProvider = providerList?.find((item) => item.casinoProviderId === Number(providerId)) || '';
  // Generate unique providers list
  const Providers = [
    { value: 'all', title: t('all') }, // Default "All" option
    ...Object.values(
      categoriesGames?.CasinoGames?.reduce((acc, item) => {
        acc[item.casinoProviderId] = {
          value: item.casinoProviderId,
          title: item.CasinoProvider?.name?.en || item.CasinoProvider?.name?.[langCode],
        };
        return acc;
      }, {}) || []
    ),
  ];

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
      dispatch(resetGames());
    } else if (selectedProvider?.value && !providerFilterEnabled) {
      page.current = 1;
      dispatch(resetGames());
    } else {
      page.current += 1;
    }

    // only fetch provider specific games when provider is selected
    const resObject = {
      categoriesGames: true,
      initialLoading: page.current === 1,
      //   // subCategory: categoryId ? [parseInt(categoryId, 10)] : [],
      providerId,
      limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
      page: page.current,
      loadMoreGames: page.current !== 1,
      search: debouncedSearch,
    };

    // dispatch(getAllGamesStart(resObject));
    dispatch(getProvidersGamesListStart(resObject));
  };

  const handleLoadMore = () => {
    if (selectedProvider?.value) {
      loadMoreGames(false, true);
    } else loadMoreGames(false);
  };

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchVal]);

  // Handle filtering cases
  useEffect(() => {
    if (debouncedSearch !== null && selectedProvider?.value !== null) {
      loadMoreGames(true);
    } else if (debouncedSearch !== null) {
      loadMoreGames(true);
    } else if (selectedProvider?.value) {
      loadMoreGames(false);
    }
  }, [dispatch, debouncedSearch, providerId, providerName]);

  // Handle initial fetch when category/subcategory changes
  useEffect(() => {
    dispatch(resetGames());
    page.current = 0;
    loadMoreGames(true);

    return () => {
      dispatch(resetGames());
    };
  }, [dispatch, providerId, providerName, userData]);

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
    categoriesGames,
    loading,
    loadMoreLoading,
    page,
    totalCount,
    count,
    searchVal,
    Providers,
    // categoryId,
    isLoggedIn,
    setSearchVal,
    navigateToGame,
    handleFavouriteGame,
    onGamePlayRedirect,
    handleLoadMore,
    selectedProvider,
    setSelectedProvider,
    currentProvider,
  };
};

export default useFetchGames;
