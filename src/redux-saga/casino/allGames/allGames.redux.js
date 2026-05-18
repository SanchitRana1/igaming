/* eslint-disable consistent-return */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: null,
  loadMoreLoading: false,
  success: false,
  error: null,
  count: 0,
  totalCount: 0,
  games: [],
  categoriesGames: [],
  casinoGamesError: false,
  casinoGamesLoading: false,
  casinoGamesSuccess: false,
  casinoGames: null,
  filteredCasinoGames: null,
  filteredCasinoGamesLoading: false,
  addToFavGamesError: true,
  addToFavGamesSuccess: false,
  addToFavGamesLoading: false,
  recentGameData: null,
  casinoFavorites: null,
  casinoGameEdge: null,
  casinoGameEdgeSuccess: false,
  casinoGameEdgeLoading: false,
  providerList: [],
  providerListLoading: false,
  providersGamesList: [],
};

const allGamesSlice = createSlice({
  name: 'allGames',
  initialState,
  reducers: {
    getAllGamesStart: (state, action) => {
      state.error = initialState.error;
      state.success = initialState.success;
      if (action.payload.loadMoreGames) {
        state.loadMoreLoading = action.payload.loadMoreGames;
      } else {
        state.loading = true;
      }
    },
    getAllGamesSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.loadMoreLoading = false;
      if (action.payload?.categoriesGames) {
        if (action.payload?.loadMoreGames) {
          state.categoriesGames.CasinoGames = [
            ...state.categoriesGames.CasinoGames,
            ...action.payload.games.CasinoGames,
          ];
        } else {
          state.categoriesGames = action.payload?.games;
        }
      }
      if (!action.payload?.categoriesGames) {
        state.games = action.payload?.games;
      }
      if (action.payload.count) {
        state.count += action.payload.count || 0;
      }
      state.totalCount = action.payload.totalCount;
      state.error = false;
      state.success = true;
    },
    getCasinoGamesStart: (state, action) => {
      const isFilteredRequest = action?.payload?.isFilteredRequest;
      state.casinoGamesError = false;
      state.casinoGamesSuccess = false;
      if (isFilteredRequest) {
        state.filteredCasinoGamesLoading = true;
      } else {
        state.casinoGamesLoading = true;
      }
    },
    getCasinoGamesSuccess: (state, action) => {
      const { data, isLoadMoreClicked, isFilteredRequest } = action && action.payload;
      const targetKey = isFilteredRequest ? 'filteredCasinoGames' : 'casinoGames';
      const loadingKey = isFilteredRequest ? 'filteredCasinoGamesLoading' : 'casinoGamesLoading';

      const existingRows = state[targetKey]?.rows || [];
      state.casinoGamesError = false;
      state[loadingKey] = false;
      state[targetKey] = isLoadMoreClicked
        ? {
            ...state[targetKey],
            rows: [...existingRows, ...(data?.rows || [])],
          }
        : data;
      if (!isFilteredRequest) {
        state.casinoGamesSuccess = true;
      }
    },
    getCasinoGamesFailure: (state, action) => {
      const isFilteredRequest = action?.payload?.isFilteredRequest;
      if (isFilteredRequest) {
        state.filteredCasinoGames = null;
        state.filteredCasinoGamesLoading = false;
      } else {
        state.casinoGames = null;
        state.casinoGamesLoading = false;
        state.casinoGamesSuccess = false;
      }
      state.casinoGamesError = true;
    },

    addToFavGamesStart: (state) => ({
      ...state,
      addToFavGamesError: false,
      addToFavGamesSuccess: false,
      addToFavGamesLoading: true,
    }),
    addToFavGamesSuccess: (state, action) => {
      if (action.payload.isFavouritePage) {
        const casinoFavouritRow = state?.casinoFavorites?.rows?.filter(
          (game) => game.casinoGameId !== action.payload.casinoGameId
        );
        state.casinoFavorites = { ...state.casinoFavorites, rows: casinoFavouritRow };
        return;
      }

      const casinoGameRows = state?.casinoGames?.rows?.map((game) => ({
        ...game,
        CasinoGames: game?.CasinoGames?.map((gameRow) => {
          if (gameRow.casinoGameId === action.payload.casinoGameId) {
            return {
              ...gameRow,
              favorite: action.payload.favStatus
                ? [{ casinoGameId: gameRow.casinoGameId, favStatus: action.payload.favStatus }]
                : [],
            };
          }
          return gameRow;
        }),
      }));

      const recemtGameRows = state?.recentGameData?.recentsGames?.map((game) => {
        if (game.casino_game_id === action.payload.casinoGameId) {
          if (action.payload.favStatus) {
            return { ...game, favouriteGame: action.payload.casinoGameId };
          }
          return { ...game, favouriteGame: null };
        }
        return game;
      });
      return {
        ...state,
        casinoGames: { ...state.casinoGames, rows: casinoGameRows },
        recentGameData: { ...state.recentGameData, recentsGames: recemtGameRows },
        addToFavGamesError: false,
        addToFavGamesSuccess: true,
        addToFavGamesLoading: false,
      };
    },
    addToFavGamesFailure: (state) => ({
      ...state,
      addToFavGamesError: true,
      addToFavGamesSuccess: false,
      addToFavGamesLoading: false,
    }),
    getAllGamesFailure: (state) => {
      state.loading = false;
      state.loadMoreLoading = false;
      state.error = 'API_FAIL';
      state.success = false;
    },
    resetGames: (state) => {
      state.error = initialState.error;
      state.success = initialState.success;
      state.games = initialState.games;
      state.categoriesGames = initialState.categoriesGames;
      // state.casinoGames = initialState.casinoGames;
      state.count = initialState.count;
      state.totalCount = initialState.totalCount;
    },
    getMiniGamesEdgeStart: (state) => {
      state.casinoGameEdge = null;
      state.casinoGameEdgeSuccess = false;
      state.casinoGameEdgeLoading = true;
    },
    getMiniGamesEdgeSuccess: (state, action) => {
      state.casinoGameEdge = action.payload.gameEdge;
      state.casinoGameEdgeSuccess = true;
      state.casinoGameEdgeLoading = false;
    },
    getMiniGamesEdgeFailure: (state) => {
      state.casinoGameEdge = null;
      state.casinoGameEdgeSuccess = false;
      state.casinoGameEdgeLoading = false;
    },
    getProviderListStart: (state) => {
      state.providerList = null;
      state.providerListLoading = true;
    },
    getProviderListSuccess: (state, action) => {
      state.providerList = action?.payload;
      state.providerListLoading = false;
    },
    getProviderListFailure: (state) => {
      state.providerList = null;
      state.providerListLoading = false;
    },
    getProvidersGamesListStart: (state, action) => {
      if (action.payload.loadMoreGames) {
        state.loadMoreLoading = action.payload.loadMoreGames;
      } else {
        state.loading = true;
      }
    },
    // getProvidersGamesListSuccess: (state, action) => {
    //   state.loading = false;
    //   state.success = true;
    //   state.loadMoreLoading = false;

    //   console.log('action.payload', action?.payload)
    //   if (action.payload?.categoriesGames) {
    //     if (action.payload?.loadMoreGames) {
    //       state.categoriesGames.CasinoGames = [
    //         ...state.categoriesGames.CasinoGames,
    //         ...action.payload.games,
    //       ];
    //     } else {
    //       // state.categoriesGames = action.payload?.games;
    //       state.categoriesGames = {
    //         ...state.categoriesGames,
    //         CasinoGames: action.payload.games,
    //       };
    //     }
    //   }
    //   if (!action.payload?.categoriesGames) {
    //     state.games = action.payload?.games;
    //   }
    //   if (action.payload.count) {
    //     state.count += action.payload.count || 0;
    //   }
    //   state.totalCount = action.payload.totalCount;
    //   state.error = false;
    //   state.success = true;

    //   // state.providersGamesList = action?.payload;
    //   // state.providersGamesListLoading = false;
    // },

    // getProvidersGamesListSuccess: (state, action) => {
    //   state.loading = false;
    //   state.success = true;
    //   state.loadMoreLoading = false;

    //   const isCategories = action.payload?.categoriesGames;

    //   if (isCategories) {
    //     const oldList = state.categoriesGames?.CasinoGames || [];
    //    const newList = action.payload.games.CasinoGames;

    //     state.categoriesGames = {
    //       ...state.categoriesGames,
    //       CasinoGames: action.payload.loadMoreGames ? [...oldList, ...newList] : newList,
    //     };
    //   } else {
    //     state.games = action.payload.games;
    //   }

    //   state.providersGamesList = action?.payload;

    //   state.count = action.payload.loadMoreGames ? state.count + action.payload.count : action.payload.count;

    //   state.totalCount = action.payload.totalCount;
    //   state.error = false;
    //   // state.success = true;
    // },

    getProvidersGamesListSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.loadMoreLoading = false;

      const isCategories = action.payload?.categoriesGames;
      const newGames = action.payload.games.CasinoGames; // FIXED

      if (isCategories) {
        const oldList = state.categoriesGames?.CasinoGames || [];

        state.categoriesGames = {
          ...state.categoriesGames,
          ...action.payload.games,
          CasinoGames: action.payload.loadMoreGames ? [...oldList, ...newGames] : newGames,
        };
      } else {
        state.games = {
          ...action.payload.games,
          CasinoGames: newGames,
        };
      }

      // state.providersGamesList =
      // state.count = action.payload.loadMoreGames
      //   ? state.count + action.payload.count
      //   : action.payload.count;
      state.count = action.payload.loadMoreGames ? state.count + action.payload.count : action.payload.count;
      state.totalCount = action.payload.totalCount;
      state.error = false;
    },
    getProvidersGamesListFailure: (state) => {
      state.loading = false;
      state.loadMoreLoading = false;
      state.error = 'API_FAIL';
      state.success = false;
    },
  },
});

export const {
  getAllGamesStart,
  getAllGamesSuccess,
  getAllGamesFailure,
  resetGames,
  getCasinoGamesFailure,
  getCasinoGamesStart,
  getCasinoGamesSuccess,
  addToFavGamesSuccess,
  addToFavGamesFailure,
  addToFavGamesStart,
  getMiniGamesEdgeStart,
  getMiniGamesEdgeSuccess,
  getMiniGamesEdgeFailure,
  getProviderListStart,
  getProviderListSuccess,
  getProviderListFailure,
  getProvidersGamesListStart,
  getProvidersGamesListSuccess,
  getProvidersGamesListFailure,
} = allGamesSlice.actions;

export default allGamesSlice.reducer;
