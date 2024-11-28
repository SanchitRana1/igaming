import axiosClient from "..";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class ResultService {
  static getResult(params) {
    return axiosClient
      .get("/sb/getResults", { params })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
