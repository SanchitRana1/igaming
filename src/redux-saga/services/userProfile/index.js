import axiosClient from "../index"
import { getErrorMessageObj } from "../../../SportsBookNode/utils/common/functions";

export default class UserProfileService {
  static getUserProfile(data) {
    return axiosClient
      .post("/user/updateProfile", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
  
  static getEmailVerify(data) {
    return axiosClient
      .post("/user/verifyEmail", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getCountries(data) {
    return axiosClient
      .get("/user/get-countries", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getAddress(data) {
    return axiosClient
      .get("/user/get-address", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static updateAddress(data) {
    return axiosClient
      .post("/user/update-address", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getuserTransaction(data) {
    return axiosClient
      .get("/user/get-transactions", { params: { ...data }})
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getuserTransaction(data) {
    return axiosClient
      .get("/user/get-transactions", { params: { ...data }})
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getUserDocumentLable(data) {
    return axiosClient
      .get("/user/get-document-labels", { params: { ...data }})
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static getUserDocumentInfo(data) {
    return axiosClient
      .get("/document/getDocuments", { params: { ...data }}).then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
  
  static  getGamblingLimit(data) {
    return axiosClient
      .get("/responsible-gambling/get-limits", { params: { ...data }})
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static uploadDocuments(data) {
    return axiosClient
      .post("document/uploadDocument", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
  
  static  updateGamblingLimit(data) {
    return axiosClient
      .post("/responsible-gambling/update-limit", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }
  
  static  updateSelfExecution(data) {
    return axiosClient
      .post("/responsible-gambling/update-self-exclusion", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static  updateSession(data) {
    return axiosClient
      .post("/user/update-session-limit", data)
      .then(({ data }) => data)
      .catch((error) => getErrorMessageObj(error));
  }

  static updateProfilePicService(data) {
    return axiosClient
      .post("/user/uploadProfileImage", data)
      .then(({data}) => data)
      .catch((error) => getErrorMessageObj(error));
  }
  
  static removeProfilePicService(data) {
    return axiosClient
      .get("/user/deleteProfileImage", data)
      .then(({data}) => data)
      .catch((error) => getErrorMessageObj(error))
  }
  
  static getProfileImageService(data) {
    return axiosClient
      .get("user/getProfileImage", data)
      .then(({data}) => data)
      .catch((error) => getErrorMessageObj(error))
  }
}
