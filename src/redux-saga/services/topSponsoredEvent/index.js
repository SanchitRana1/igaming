import axiosClient from "..";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class topSponsoredEventService {
  static getTopSponsoredEvent(payload) {
    return axiosClient
      .get("/sb/getSponsored", {
        params: { ...payload }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
