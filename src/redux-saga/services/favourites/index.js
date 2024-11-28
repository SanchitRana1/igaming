import axiosClient from "..";
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class FavouriteService {
  static getFavouritesMatches(payload) {
    !payload.search && delete payload.search;
    return axiosClient
      .get("/sb/getFavoriteEvents", {
        params: {
          ...payload
        }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static addOrRemoveFavourites(payload) {
    return axiosClient
      .get("/sb/addToFavorite", {
        params: { ...payload }
      })
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
}
