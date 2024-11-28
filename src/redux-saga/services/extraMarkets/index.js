import axiosClient from "..";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class ExtraMarketsService {
  static getSingleMatch(params) {
    return axiosClient
      .get("/sb/singleEvent", {
        params
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getExtraMarkets(params) {
    return axiosClient
      .get("/sb/getMarkets", {
        params
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
