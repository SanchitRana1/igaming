import axiosClient from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class bannerService {
  static getBanner(payload) {
    return axiosClient
      .post("/user/getBanner", payload )
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}