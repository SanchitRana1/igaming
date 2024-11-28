import axiosClient from "..";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class topMatchesService {
  static getTopMatches(payload) {
    return axiosClient
      .get("/sb/getTopEvents", {
        params: {
          ...payload
        }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
