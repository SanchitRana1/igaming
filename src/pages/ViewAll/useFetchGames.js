/* eslint-disable consistent-return */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { VIEW_ALL_DISPLAY_GAME_LIMIT } from '@utils/constants';
import {
  getAllGamesStart,
  resetGames,
  addToFavGamesStart,
  // getProviderListStart,
} from '@reduxSaga/casino/allGames/allGames.redux';
import notify from '@helpers/notify.helpers';
import { toggleLoginModal } from '@reduxSaga/UI/UI.redux';
import { openErrorToaster } from '@network/interceptors/handlers/toaster.helpers';

const useFetchGames = (t, langCode) => {
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const { categoryId = '', subCategoryId = '' } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, categoriesGames, loadMoreLoading, totalCount, count, providerList } = useSelector(
    (state) => state.casino.allGames
  );
  const { loginData: userInfo, isLoggedIn, userData, walletAmount } = useSelector((state) => state.auth);
  const [searchVal, setSearchVal] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const page = useRef(0);
  const { activeWallet } = useSelector((state) => state.user);
  const LIVE_ONLY_PROVIDERS = ['pragmaticplaylive', 'bingo', 'evolution'];

  // const betskiOriginalsCategory = categoriesGames?.name?.en?.replace(/\s+/g, '')?.toLowerCase().includes('betski');
  const currentCategory = categoriesGames?.name?.en?.replace(/\s+/g, '')?.toLowerCase();
  // const filteredProviders = providerList?.filter((p) => {
  //   const name = p?.name?.en?.toLowerCase() ?? '';
  //   return currentCategory?. ? name.includes('betski') : !name.includes('betski');
  // });

  const providerFilterByCategory = (providerName, category) => {
    const name = providerName.toLowerCase();

    // Betski Originals → only Betski providers
    if (category?.includes('betski')) {
      return name.includes('betski');
    }

    // Slots → exclude live-only providers
    if (category?.includes('slot')) {
      return !LIVE_ONLY_PROVIDERS.some((p) => name.includes(p));
    }

    // Live Casino or Game Shows → ONLY live-only providers
    if (category?.includes('live') || category?.includes('gameshow')) {
      return LIVE_ONLY_PROVIDERS.some((p) => name.includes(p));
    }

    // Default → view all
    return true;
  };
  // filtering sorted providers
  const filteredProviders = providerList
    ?.slice()
    ?.sort((a, b) =>
      (a?.name?.en ?? '').localeCompare(b?.name?.en ?? '', undefined, {
        sensitivity: 'base',
      })
    )
    ?.filter((p) => providerFilterByCategory(p?.name?.en ?? '', currentCategory));

  const Providers = [
    { value: 'all', title: t('all') },
    ...(filteredProviders?.map((item) => ({
      value: item.casinoProviderId,
      title: item?.title || item?.name?.[langCode] || item?.name?.en,
    })) || []),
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

    const resObject = {
      categoriesGames: true,
      initialLoading: page.current === 1,
      subCategory: categoryId ? [parseInt(categoryId, 10)] : [],
      providerId: selectedProvider?.value === 'all' ? '' : selectedProvider?.value,
      limit: VIEW_ALL_DISPLAY_GAME_LIMIT,
      pageNo: page.current,
      loadMoreGames: page.current !== 1,
      search: debouncedSearch,
    };
    // if (providerList?.length === 0) {
    //   dispatch(getProviderListStart());
    // }
    dispatch(getAllGamesStart(resObject));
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
      loadMoreGames(true);
    }
  }, [dispatch, debouncedSearch, selectedProvider]);

  // Handle initial fetch when category/subcategory changes
  // useEffect(() => {
  //   dispatch(resetGames());
  //   page.current = 0;
  //   loadMoreGames(true);
  //   setSelectedProvider(null);

  //   return () => {
  //     dispatch(resetGames());
  //   };
  // }, [dispatch, categoryId, subCategoryId, userData]);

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

  // reset provider when category/subcategory changes
  useEffect(() => {
    setSelectedProvider(null);
  }, [categoryId, subCategoryId]);

  // Handle initial fetch when category/subcategory changes
  useEffect(() => {
    if (selectedProvider === null) {
      dispatch(resetGames());
      page.current = 0;
      loadMoreGames(true);
    }
  }, [dispatch, categoryId, subCategoryId, selectedProvider]);

  return {
    categoriesGames,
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
