import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  CASINO_LOAD_PAGINATION_LIMIT,
  CASINO_SUB_CATE_GAME_LIMIT,
} from 'constants/index';
import { getAuthToken } from 'helpers/cookie.helpers';
import {
  getCasinoCategoriesService,
  getSiteSettingDataService,
} from 'network/services/general.service';
import {
  getGamesListService,
  getResentGameService,
} from 'network/services/sportsBook.service';
import { getRecentGameData } from 'redux-thunk/redux/slices/games.slice';
import {
  getCategoriesDataSuccess,
  getSettingDataSuccess,
  setCategoryGames,
} from 'redux-thunk/redux/slices/general.slice';

const isLoggedIn = getAuthToken();

export const getCategoryData = createAsyncThunk(
  '/getCategoryData',
  async (data, thunkApi) => {
    try {
      // const res = await getCasinoCategoriesService();
      const res = {}
      let categoryGames = {};
      res?.casinoCategories?.slice(0, 2).forEach(async (item) => {
        try {
          // const cateGameData = await getGamesListService({
          //   limit: CASINO_LOAD_PAGINATION_LIMIT,
          //   categories: `["${item?.id}"]`,
          //   pageNo: 1,
          // });
          const cateGameData = {}
          categoryGames = {
            id: item?.id,
            ...cateGameData.casinoGames,
          };
          thunkApi.dispatch(setCategoryGames(categoryGames));
        } catch (err) {
          console.error('Error in getting casino games', err?.message);
        }
      });
      const gameData = {}
      // const gameData = await getGamesListService({
      //   limit: CASINO_SUB_CATE_GAME_LIMIT,
      //   pageNo: 1,
      // });

      categoryGames = {
        id: 'all',
        ...gameData.casinoGames,
      };
      thunkApi.dispatch(setCategoryGames(categoryGames));

      if (isLoggedIn) {
        const recentGameData = {}
        // const recentGameData = await getResentGameService({
        //   limit: CASINO_SUB_CATE_GAME_LIMIT,
        //   pageNo: 1,
        // });
        categoryGames = {
          id: 'recentPlayed',
          rows: recentGameData?.data,
        };
        thunkApi.dispatch(setCategoryGames(categoryGames));
      }
      thunkApi.dispatch(getCategoriesDataSuccess(res));
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getSiteSettingData = createAsyncThunk(
  '/getSiteSettingData',
  async (data, thunkApi) => {
    try {
      const res = {}
      // const res = await getSiteSettingDataService();
      thunkApi.dispatch(getSettingDataSuccess(res));
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);

export const getRecentCasinoGames = createAsyncThunk(
  'fetch/recent-casino',
  async (data, thunkApi) => {
    try {
      // const res = await getResentGameService();
      const res = {}
      thunkApi.dispatch(getRecentGameData(res));
      return res;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error && error[0] && error[0]?.description
      );
    }
  }
);
