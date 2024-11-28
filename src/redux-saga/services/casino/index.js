import axiosClient from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class CasinoService {
  static getProviders (payload) {
    return axiosClient
      .get("/casino/v2/provider", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getCategories (payload) {
    return axiosClient
      .get("/casino/v2/category", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getSubcategories (payload) {
    return axiosClient
      .get("/casino/v2/sub-category", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getGames (payload) {
    return axiosClient
      .get("/casino/v2/games", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getAllGames (payload) {
    return axiosClient
      .get("/casino/v2/games", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getCategoryGames (payload) {
    return axiosClient
      .get("/casino/v2/category-games", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getFavorites (payload) {
    return axiosClient
      .get("/casino/v2/favorites", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getLaunchGameDemoUrl (payload) {
    return axiosClient
      .post("/casino/v2/demo-game", payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getLaunchGameRealUrl (payload) {
    return axiosClient
      .post("/casino/v2/launch-game", payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static addToFav (payload) {
    return axiosClient
      .post("/casino/v2/favorite", payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }



  static getCasinoTransaction (payload) {
    return axiosClient
      .post("/casino/v2/transactions", payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));

  }

  static getRecentGames (payload) {
    return axiosClient
      .get("/casino/v2/recents-casino-games", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
