// eslint-disable-next-line import/no-cycle
import axiosClient from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class WithdrawService {
    static withdraw (payload) {
        return axiosClient
        .post("/payment/withdrawalRequest", payload?.payload)
        .then(({ data }) => data)
        .catch((error) => getErrorMessageObj(error));
    }
}
