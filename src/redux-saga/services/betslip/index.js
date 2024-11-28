import axiosClient from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class BetslipService {
  static placeBet (payload) {
    return axiosClient
      .post("/sb/betPlace", payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
