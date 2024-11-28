// eslint-disable-next-line import/no-extraneous-dependencies
import qs from 'qs';
// eslint-disable-next-line import/no-cycle
import axiosClient, { axiosClientUrlFormat } from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class DepositService {
  static deposit (payload) {
    return axiosClient
      .post("/payment/getPaymentToken", payload?.payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  // static paymentResponse (payload) {
  //   return axiosClientUrlFormat
  //     .post(`webflow?transaction=${payload?.transaction}`, qs.stringify(payload))
  //     .then(({ data }) => data)
  //     .catch((error) => getErrorMessageObj(error));
  // }
}