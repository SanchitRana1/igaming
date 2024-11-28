import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cmsData: null,
  cmsDataLoading: false,
  cmsDataError: false,
  cmsDataSuccess: false,
  aboutUs: null,
  aboutUsLoading: false,
  aboutUsSuccess: false,
  aboutUsError: false
};

const cmsSlice = createSlice({
  name: "cms",
  initialState,
  reducers: {
    getCmsDataStart: (state) => ({
      ...state,
      cmsData: null,
      cmsDataError: false,
      cmsDataSuccess: false,
      cmsDataLoading: true
    }),
    getCmsDataSuccess: (state, action) => ({
      ...state,
      cmsDataError: false,
      cmsDataLoading: false,
      cmsData: action && action.payload,
      cmsDataSuccess: true
    }),
    getCmsDataFailure: (state) => ({
      ...state,
      cmsDataError: true,
      cmsData: null,
      cmsDataLoading: false,
      cmsDataSuccess: false,
    }),
    getAboutUsStart: (state) => ({
      ...state,
      aboutUs: null,
      aboutUsError: false,
      aboutUsSuccess: false,
      aboutUsLoading: true
    }),
    getAboutUsSuccess: (state, action) => ({
      ...state,
      aboutUsError: false,
      aboutUsLoading: false,
      aboutUs: action && action.payload,
      aboutUsSuccess: true
    }),
    getAboutUsFailure: (state) => ({
      ...state,
      aboutUsError: true,
      aboutUs: null,
      aboutUsLoading: false,
      aboutUsSuccess: false,
    }),
  }
});

export const {
  getCmsDataStart,
  getCmsDataSuccess,
  getCmsDataFailure,
  getAboutUsFailure,
  getAboutUsStart,
  getAboutUsSuccess
} = cmsSlice.actions;

export default cmsSlice.reducer;
