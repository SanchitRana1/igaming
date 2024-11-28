// eslint-disable-next-line import/no-cycle
import axiosClient, { axiosClientCached } from "..";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class SportsService {
  static getSports(params) {
    return axiosClient
      .get("/sb/getSports", { params })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getTopSport(payload) {
    return axiosClient
      .get("/sb/getTopSports", { payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getCountries(payload) {
    return axiosClient
      .get("/sb/getCountries", {
        params: {
          sportId: payload?.sportsId,
          ...payload
        }
      })
      .then(({ data }) => data)
      .catch((error) => {
        console.log(error);
        return getErrorMessageObj(error);
      });
  }

  static getLeagues({ payload }) {
    return axiosClient
      .get("/sb/getLeagues", {
        params: { ...payload }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getTopLeagues({ payload }) {
    return axiosClientCached
      .get("/sb/getTopLeagues", {
        params: {
          ...payload
        }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getTopSports({ payload }) {
    return axiosClient
      .get("sb/getSports", {
        params: {
          ...payload
        }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static async getBannersData(params) {
    return axiosClientCached
      .get("user/getBanner", {
        params
      })
      .then(({ data }) => data?.data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getPopularCountry({ payload }) {
    return axiosClientCached
      .get("sb/getPopularCountry", {
        params: {
          ...payload
        }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
