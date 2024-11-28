import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";
import axiosClient from "../index";

export default class sportsbookTransactionsService {
  static getSportsbookTransactions (payload) {
    return axiosClient
      .get("/bet/sport-book/get-transactions", {
        params: { ...payload }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
