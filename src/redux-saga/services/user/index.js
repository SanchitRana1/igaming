import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";
import axiosClient from "../index";

export default class UserService {
  static getUserInfo (payload) {
    return axiosClient
      .get("/user/get-user", {
        params: { ...payload }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getUserSetting (payload) {
    return axiosClient
      .get("/user/getSettings", {
        params: { ...payload }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}


