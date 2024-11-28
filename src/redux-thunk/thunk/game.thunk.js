import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getGamesListService,
  getFavouriteGameService,
  addFavouriteGameService,
  // getGameStartService,
} from 'network/services/sportsBook.service';
import { getGameDataServices } from 'network/services/casino.service';

import {
  getGameDataSucces,
  setAllGames,
  setAllSubCategoryGames,
  setFavCasinoGames,
  setFilteredGames,
  setPopupGames,
} from '../redux/slices/games.slice';

export const getCasinoGamesList = createAsyncThunk(
  'fetch/casino-category-games',
  async ({ data }, thunkApi) => {
    try {
      // const res = await getGamesListService({ ...data });
      const res = {}
      const { categoryWiseGamesList } = thunkApi?.getState()?.games || {};
      const updatedList = [
        ...categoryWiseGamesList,
        { type: data?.type, ...res },
      ];
      return updatedList;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getSearchedGames = createAsyncThunk(
  'fetch/searched-games-list',
  async ({ data = {}, hasMore = false, popupGames = false }, thunkApi) => {
    try {
      // const res = await getGamesListService({ ...data }, hasMore);
      const res = {}
      if (hasMore) {
        const { filteredGames, searchPopupGames } =
          thunkApi?.getState()?.games || {};
        const gameData = popupGames ? searchPopupGames : filteredGames;
        res.casinoGames = {
          count: res?.casinoGames?.count,
          rows: [
            ...(gameData?.casinoGames?.rows || []),
            ...(res?.casinoGames?.rows || []),
          ],
        };
      }
      res.popupGames = popupGames;
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getFavCasinoGames = createAsyncThunk(
  'fetch/fav-casino',
  async (data, thunkApi) => {
    try {
      const res = await getFavouriteGameService(data.payload);
      thunkApi.dispatch(setAllGames(res));
      return { ...res.favoriteGames, isLoadMore: data?.isLoadMore };
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const favoriteGameHandlerGenric = createAsyncThunk(
  'fetch/add-favourite-games',
  async (
    {
      gameData,
      isFilteredGames,
      isPopupGames,
      categoryId,
      isFavoriteGames,
      userId,
    },
    thunkApi
  ) => {
    const { id } = gameData;
    try {
      const res = await addFavouriteGameService({ casinoGameId: id, userId });

      const {
        filteredGames,
        searchPopupGames,
        subCategoryGames,
        favoriteCasinoGames,
      } = thunkApi?.getState()?.games || {};

      if (isFilteredGames) {
        const rows = filteredGames.casinoGames.rows?.map((item) =>
          item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
        );
        const newFilteredGames = {
          casinoGames: {
            rows,
            count: filteredGames?.casinoGames?.count || rows.length,
          },
        };
        thunkApi?.dispatch(setFilteredGames(newFilteredGames));
      } else if (isPopupGames) {
        const rows = searchPopupGames?.casinoGames?.rows?.map((item) =>
          item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
        );
        const newPopupGames = {
          casinoGames: {
            rows,
            count: searchPopupGames?.casinoGames?.count || rows.length,
          },
        };
        thunkApi?.dispatch(setPopupGames(newPopupGames));
      } else if (categoryId) {
        const subCateGames =
          subCategoryGames?.[categoryId]?.map((item) =>
            item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
          ) || subCategoryGames?.[categoryId];
        const newSubCategoryGames = {
          ...subCategoryGames,
          [categoryId]: subCateGames,
        };
        thunkApi?.dispatch(setAllSubCategoryGames(newSubCategoryGames));
      } else if (isFavoriteGames) {
        const rows = favoriteCasinoGames?.rows?.filter(
          (item) => item.casinoGameId !== id
        );
        const newFavoritesGames = {
          rows,
          count: favoriteCasinoGames?.count
            ? favoriteCasinoGames.count - 1
            : rows.length,
        };
        thunkApi?.dispatch(setFavCasinoGames(newFavoritesGames));
      }

      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getGameData = createAsyncThunk(
  '/getGameData',
  async (data, thunkApi) => {
    try {
      const res = await getGameDataServices(data);
      thunkApi.dispatch(getGameDataSucces(res));
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);
