import axiosClient from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class SignupService {
  static getSignup(data) {
    return axiosClient
      .post("/user/signup", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
