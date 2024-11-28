import { getErrorMessageObj } from "SportsBookNode/utils/common/functions";
import axiosClient  from "../index";

export default class authenticationService {
  static login(payload) {
    return axiosClient
      .post("/user/login", payload)
      .then(({ data }) => data)
      .catch((error) => {
        if (error.data) {
          return { error: error.data };
        }
        return {
          error
        };
      })
  }

  static forgotPassword(payload) {
    return axiosClient
      .post("/user/forgotPassword", payload)
      .then(({ data }) => data)
      .catch((error) => {
        if (error.data) {
          return { error: error.data };
        }
        return {
          error
        };
      });
  }

  static verifyPasswordToken(payload) {
    return axiosClient
      .post("/user/verifyPasswordToken", payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static logout(payload) {
    return axiosClient
      .post("/user/logout", payload)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }



  
}