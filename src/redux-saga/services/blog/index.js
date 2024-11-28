import axiosClient from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class blogService {
  static getBlog(payload){
    return axiosClient
      .get("/user/getBlogs", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getBlogBySlug(payload){
    return axiosClient
      .get("/user/getBlogs", { params: payload })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

}