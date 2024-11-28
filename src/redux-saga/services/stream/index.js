// import sportsBookAxiosClient from "../../../network/sportsBookAxiosCilent/index";
import axios from "axios";

import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class Stream {
  static async getStreamData(params) {
    try {
      const { data } = await axios.get("streaming_url", {
        params
      });
      return { data };
    } catch (error) {
      return getErrorMessageObj(error);
    }
  }
}
