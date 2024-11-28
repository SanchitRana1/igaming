import axiosClient from "..";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class extramarketFilterService {
  static getExtraMarketFilter(params) {
    return axiosClient
      .get("/sb/marketcategories", {
        params
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
