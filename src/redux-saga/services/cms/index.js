import axiosClient from "../index";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class cmsDataService {
  static getCmsData (payload) {
    return axiosClient
      .get(`/user/getCMS${payload?.slug ? `?slug=${payload?.slug}` : ``}`)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
